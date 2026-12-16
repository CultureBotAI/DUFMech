'use strict';

const {test, before, after} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const {execFileSync} = require('node:child_process');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.resolve(__dirname, '..');
const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'dufmech-browser-'));
const screenshots = process.env.DUFMECH_SCREENSHOT_DIR || path.join(os.tmpdir(), 'dufmech-browser-screenshots');
const realSite = path.resolve(process.env.DUFMECH_SITE_DIR || path.join(root, 'pages'));
let server, browser, origin;

before(async () => {
  assert.ok(fs.existsSync(path.join(realSite, 'catalogue.json')),
    `Build the current site before browser testing: ${realSite} (or set DUFMECH_SITE_DIR)`);
  execFileSync(process.env.DUFMECH_PYTHON || path.join(root, '.venv/bin/python'),
    ['tests/site_browser_fixture.py', fixture], {cwd: root, env: {...process.env, PYTHONPATH: 'src:.'}});
  fs.mkdirSync(screenshots, {recursive: true});
  server = http.createServer((req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const actual = realSite && pathname.startsWith('/real/');
    const directory = actual ? path.resolve(realSite) : fixture;
    const relative = actual ? pathname.slice(6) : pathname.slice(1);
    let file = path.resolve(directory, relative || 'index.html');
    if (!file.startsWith(directory + path.sep)) { res.writeHead(403).end(); return; }
    try {
      if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
      const types = {'.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json'};
      res.setHeader('Content-Type', (types[path.extname(file)] || 'text/plain') + '; charset=utf-8');
      res.end(fs.readFileSync(file));
    } catch (_) { res.writeHead(404).end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({headless: true,
    ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? {executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
});

after(async () => {
  if (browser) await browser.close();
  if (server) await new Promise(resolve => server.close(resolve));
  fs.rmSync(fixture, {recursive: true, force: true});
});

async function ready(page, relative = '/index.html') {
  await page.goto(siteURL(relative));
  await page.locator('#family-controls:not([hidden])').waitFor();
}

function siteURL(relative) {
  if (process.env.DUFMECH_SITE_URL && relative.startsWith('/real/')) {
    return new URL(relative.slice('/real/'.length), process.env.DUFMECH_SITE_URL).href;
  }
  return origin + relative;
}

async function noOverflow(page) {
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, page.url());
}

async function firstId(page) {
  return page.locator('#family-table tbody tr').first().getAttribute('id');
}

function exDufScope(t) {
  const {fields, rows} = JSON.parse(fs.readFileSync(path.join(realSite, 'catalogue.json'), 'utf8'));
  const cell = (row, field) => row[fields.indexOf(field)];
  const scope = rows.filter(row => cell(row, 'unknown_status') === 'EX_DUF');
  if (!scope.length) t.skip('Catalogue has no ex-DUF families');
  else assert.ok(fs.existsSync(path.join(realSite, 'ex-duf-tree.html')), 'Expected the ex-DUF tree');
  return {rows, scope, cell};
}

test('full family tree mirrors all catalogue groups and opens a native family from each', async () => {
  const {fields, rows} = JSON.parse(fs.readFileSync(path.join(realSite, 'catalogue.json'), 'utf8'));
  const seed = fields.indexOf('unknown_status'), status = fields.indexOf('curation_status');
  const pfam = fields.indexOf('pfam_id');
  const page = await browser.newPage({viewport: {width: 320, height: 820}, locale: 'en-US'});
  try {
    await page.goto(siteURL('/real/index.html'));
    await page.getByRole('link', {name: 'Explore the full family tree'}).click();
    const groups = new Set(rows.map(row => row[seed]));
    await page.locator('.mt-branch').first().waitFor();
    assert.equal(await page.locator('.mt-branch').count(), groups.size);
    for (const group of groups) {
      const members = rows.filter(row => row[seed] === group);
      const row = members[0];
      const state = new URLSearchParams({group, category: row[status]});
      await page.goto('about:blank');
      await page.goto(siteURL('/real/family-tree.html') + '#' + state);
      const active = page.locator('a[aria-current][href="#' + state + '"]');
      await active.waitFor();
      const branch = page.locator('details.mt-branch[open]').filter({
        has: active,
      });
      assert.equal(await branch.locator('summary .mt-count').textContent(), members.length.toLocaleString('en-US'));
      for (const category of new Set(members.map(item => item[status]))) {
        const selector = new URLSearchParams({group, category});
        const count = members.filter(item => item[status] === category).length;
        assert.equal(await branch.locator('a[href="#' + selector + '"] .mt-count').textContent(), count.toLocaleString('en-US'));
      }
      state.set('record', row[pfam]);
      const selection = siteURL('/real/family-tree.html') + '#' + state;
      const destination = siteURL('/real/families/' + row[pfam] + '.html');
      await page.goto(selection);
      const full = page.getByRole('link', {name: 'Open full record'}).and(page.locator('a[href="' + destination + '"]'));
      await full.waitFor();
      await Promise.all([page.waitForURL(destination), full.click()]);
      assert.ok((await page.locator('h1').textContent()).includes(row[pfam]));
      await page.goBack();
      await page.waitForURL(selection);
      await full.waitFor();
      await noOverflow(page);
    }
  } finally { await page.close(); }
});

test('ex-DUF tree covers the catalogue and opens native Pfam records', async t => {
  const {rows, scope, cell} = exDufScope(t);
  if (!scope.length) return;
  const statuses = new Set(scope.map(row => cell(row, 'curation_status')));
  const context = await browser.newContext({viewport: {width: 320, height: 820}});
  const page = await context.newPage();
  try {
    await page.goto(siteURL('/real/category/ex_duf.html'));
    await page.getByRole('link', {name: 'Explore the ex-DUF family tree'}).click();
    await page.locator('.mt-chart-link').first().waitFor();
    assert.equal(await page.locator('.mt-chart-link').count(), statuses.size);
    assert.ok(await page.locator('details.mt-branch').evaluate(branch => branch.open));
    assert.equal(await page.locator('.mt-category:visible').count(), statuses.size);
    await noOverflow(page);

    for (const status of statuses) {
      const expected = scope.filter(row => cell(row, 'curation_status') === status);
      const categoryHref = new URLSearchParams({group: 'EX_DUF', category: status}).toString();
      const link = page.locator('.mt-chart-link[href="#' + categoryHref + '"]');
      assert.equal(await link.locator('.mt-count').textContent(), new Intl.NumberFormat().format(expected.length));
      await link.click();
      await page.locator('.mt-record').first().waitFor();
      const ids = [];
      for (;;) {
        ids.push(...await page.locator('.mt-record .mt-id').allTextContents());
        const next = page.getByRole('link', {name: 'Next', exact: true});
        if (!await next.count()) break;
        const previousFirst = await page.locator('.mt-record').first().getAttribute('href');
        await next.click();
        await page.waitForFunction(old => {
          const first = document.querySelector('.mt-record');
          return first && first.getAttribute('href') !== old;
        }, previousFirst);
      }
      assert.deepEqual(ids.sort(), expected.map(row => cell(row, 'pfam_id')).sort());
      await page.locator('.mt-root').click();
      await page.locator('.mt-chart-link').first().waitFor();
    }

    const linked = scope.find(row => /^IPR[0-9]{6}$/.test(cell(row, 'interpro_id')));
    const family = linked || scope[0];
    const id = cell(family, 'pfam_id');
    await page.locator('.mt-lookup input').fill(id);
    await page.locator('.mt-lookup button').click();
    const fullRecord = page.getByRole('link', {name: 'Open full record'});
    await fullRecord.waitFor();
    const destination = new URL(siteURL('/real/families/' + id + '.html'));
    assert.equal(await fullRecord.getAttribute('href'), destination.href);
    if (linked) {
      assert.equal(await page.locator('.mt-predicate').textContent(), 'interpro_id');
      const interpro = cell(linked, 'interpro_id');
      const source = 'https://www.ebi.ac.uk/interpro/entry/InterPro/' + interpro + '/';
      assert.equal(await page.getByRole('link', {name: 'Source', exact: true}).getAttribute('href'), source);
      await page.locator('.mt-target').click();
      await page.getByRole('heading', {name: 'Integrated InterPro entry'}).waitFor();
      assert.equal(await fullRecord.getAttribute('href'), source);
      await page.getByRole('button', {name: '← Back'}).click();
      await page.locator('.mt-predicate').waitFor();
    }
    await noOverflow(page);
    await fullRecord.click();
    assert.match(await page.locator('h1').textContent(), new RegExp(id));
    await page.goBack();
    await fullRecord.waitFor();
    assert.equal(await page.locator('.mt-primary-id').textContent(), id);

    await page.setViewportSize({width: 1280, height: 840});
    await noOverflow(page);
    const selected = new URLSearchParams({group: 'EX_DUF', category: cell(family, 'curation_status'), record: id});
    const deepLink = siteURL('/real/ex-duf-tree.html') + '#' + selected;
    await page.goto('about:blank');
    await page.goto(deepLink);
    await fullRecord.waitFor();
    await page.keyboard.press('Tab');
    assert.equal(await page.locator('.mt-skip').evaluate(link => link === document.activeElement), true);
    await page.keyboard.press('Enter');
    assert.equal(page.url(), deepLink);
    assert.equal(await page.locator('main').evaluate(main => main === document.activeElement), true);
    assert.equal(await page.locator('.mt-primary-id').textContent(), id);
    const outside = rows.find(row => cell(row, 'unknown_status') !== 'EX_DUF');
    if (outside) {
      await page.locator('.mt-lookup input').fill(cell(outside, 'pfam_id'));
      await page.locator('.mt-lookup button').click();
      await page.getByText('This identifier has no local record.').waitFor();
    }
  } finally {
    await context.close();
  }
});

test('ex-DUF pagination announces the new page and category', async t => {
  const {scope, cell} = exDufScope(t);
  if (!scope.length) return;
  const counts = new Map();
  for (const row of scope) {
    const status = cell(row, 'curation_status');
    counts.set(status, (counts.get(status) || 0) + 1);
  }
  const [statusId, total] = [...counts].sort((a, b) => b[1] - a[1])[0];
  const pageSize = 50;
  if (total <= pageSize) return t.skip('All curation statuses fit on one page');
  const page = await browser.newPage();
  try {
    await page.goto(siteURL('/real/ex-duf-tree.html'));
    const hash = new URLSearchParams({group: 'EX_DUF', category: statusId});
    await page.locator('.mt-chart-link[href="#' + hash + '"]').click();
    await page.locator('.mt-record').first().waitFor();
    const next = page.getByRole('link', {name: 'Next', exact: true});
    assert.equal(await next.count(), 1);
    const category = await page.locator('.mt-category[aria-current] span').first().innerText();
    assert.ok(category.trim().length > 0);
    await next.focus();
    await page.keyboard.press('Enter');
    const position = 'Page 2 of ' + Math.ceil(total / pageSize).toLocaleString();
    await page.locator('.mt-pager').getByText(position, {exact: true}).waitFor();
    const announcement = category + ' · ' + position;
    assert.equal(await page.getByRole('status').textContent(), announcement);
    assert.equal(await page.locator('.mt-pane h2').textContent(), announcement);
    const hidden = await page.locator('.mt-pane h2 .mt-sr').boundingBox();
    assert.ok(hidden && hidden.width <= 1 && hidden.height <= 1);
    assert.equal(await page.locator('.mt-pane h2').evaluate(heading => heading === document.activeElement), true);
  } finally {
    await page.close();
  }
});

test('unknown ex-DUF identifiers leave room between recovery controls', async t => {
  if (!exDufScope(t).scope.length) return;
  const page = await browser.newPage();
  try {
    await page.goto(siteURL('/real/ex-duf-tree.html'));
    await page.locator('.mt-lookup input').fill('UNLISTED_FAMILY');
    await page.locator('.mt-lookup button').click();
    await page.getByText('This identifier has no local record.').waitFor();
    for (const width of [320, 1280]) {
      await page.setViewportSize({width, height: 820});
      const back = await page.getByRole('button', {name: '← Back'}).boundingBox();
      const overview = await page.getByRole('link', {name: 'Category overview'}).boundingBox();
      const gap = Math.max(overview.x - back.x - back.width, overview.y - back.y - back.height);
      assert.ok(gap >= 4, `At ${width}px the Back and overview controls have ${gap}px between them`);
    }
    await page.getByRole('button', {name: '← Back'}).click();
    await page.getByRole('heading', {name: 'Largest categories'}).waitFor();
    await page.locator('.mt-lookup input').fill('UNLISTED_FAMILY');
    await page.locator('.mt-lookup button').click();
    await page.getByRole('link', {name: 'Category overview'}).click();
    await page.getByRole('heading', {name: 'Largest categories'}).waitFor();
    assert.ok(!new URLSearchParams(new URL(page.url()).hash.slice(1)).has('record'));
  } finally {
    await page.close();
  }
});

test('optional content failure preserves native family search and holds signed bookmarks', async () => {
  const index = JSON.parse(fs.readFileSync(path.join(realSite, 'catalogue.json'), 'utf8'));
  const id = index.rows.at(-1)[index.fields.indexOf('pfam_id')];
  for (const failure of ['script', 'profile', 'vector']) {
    const page = await browser.newPage();
    if (failure === 'script') {
      await page.route('**/record-facets.js', route => route.abort());
    } else {
      const broken = structuredClone(index);
      if (failure === 'profile') broken.content_profile = null;
      else broken.rows[0][broken.fields.indexOf('content')] = 'invalid';
      await page.route('**/catalogue.json', route => route.fulfill({json: broken}));
    }
    await ready(page, '/real/index.html?q=' + id);
    assert.equal(await firstId(page), id);
    assert.equal(await page.locator('#catalogue-error').isVisible(), false);
    await ready(page, '/real/index.html?content-citation=present&keep=1');
    assert.match(await page.locator('#family-count').innerText(), /Results unavailable/);
    assert.equal(await page.locator('#family-table tbody tr').count(), 0);
    await page.fill('#family-query', id);
    assert.equal(new URL(page.url()).searchParams.get('content-citation'), 'present');
    await page.click('#reset-families');
    assert.equal(new URL(page.url()).searchParams.has('content-citation'), false);
    assert.equal(new URL(page.url()).searchParams.get('keep'), '1');
    await page.fill('#family-query', id);
    assert.equal(await firstId(page), id);
    await page.close();
  }
});

test('real family content counts, cards and bookmarks agree across the full catalogue', async () => {
  const source = JSON.parse(fs.readFileSync(path.join(realSite, 'index.json'))).families;
  const index = JSON.parse(fs.readFileSync(path.join(realSite, 'catalogue.json')));
  const keys = ['citation', 'interpro', 'example'];
  const states = {'+': 'present', '-': 'missing', '?': 'unassessed'};
  const vectors = new Map();
  for (const row of source) {
    const citation = /\[cite:PUB\d+\]|\bPMID:\d+\b/.test(row.description.replace(/https?:\/\/[^\s<>\[\]]+/g, ' '));
    const examples = Object.values(row.cross_mech.records_by_mech).some(n => n > 0);
    const status = examples ? '+' : row.cross_mech.scanned ? '-' : '?';
    vectors.set(row.pfam_id, (citation ? '+' : '-') + (/^IPR\d{6}$/.test(row.interpro_id) ? '+' : '-') + status);
  }
  const idColumn = index.fields.indexOf('pfam_id');
  const vectorColumn = index.fields.indexOf('content');
  assert.equal(index.rows.length, vectors.size);
  for (const row of index.rows) assert.equal(row[vectorColumn], vectors.get(row[idColumn]));
  const expectedCount = predicate => Array.from(vectors.values()).filter(predicate).length;

  for (const width of [1280, 390]) {
    const context = await browser.newContext({viewport: {width, height: 850}});
    const page = await context.newPage();
    await ready(page, '/real/index.html?keep=1#families');
    const controls = page.locator('select[data-content-filter]');
    for (const [i, key] of keys.entries()) {
      const select = page.locator('[data-content-filter="' + key + '"]');
      for (const [code, name] of Object.entries(states)) {
        const expected = expectedCount(vector => vector[i] === code);
        if (!expected) continue;
        await select.selectOption(name);
        assert.match(await page.locator('#family-count').innerText(), new RegExp('^' + expected.toLocaleString('en-US') + ' of '));
        const cells = page.locator('#family-table [data-feature="' + key + '"]');
        assert.equal(await cells.count(), Math.min(50, expected));
        assert.deepEqual(await cells.evaluateAll(nodes => [...new Set(nodes.map(node => node.dataset.state))]), [name]);
        const first = await firstId(page);
        const linked = page.locator('#family-table tbody tr').first();
        assert.equal(await linked.locator('.mech-content-strip').getAttribute('role'), 'img');
        assert.deepEqual(await linked.locator('[data-feature]').evaluateAll(nodes => nodes.map(n => n.dataset.state)),
          [...vectors.get(first)].map(mark => states[mark]));
      }
      await select.selectOption('');
    }
    await controls.nth(0).selectOption('present');
    await controls.nth(2).selectOption('missing');
    const mixed = expectedCount(vector => vector[0] === '+' && vector[2] === '-');
    assert.ok(mixed > 0);
    assert.match(await page.locator('#family-count').innerText(), new RegExp('^' + mixed.toLocaleString('en-US') + ' of '));
    await page.selectOption('#family-sort', 'pfam_id-asc');
    await page.reload();
    await page.locator('#family-controls:not([hidden])').waitFor();
    assert.equal(await controls.nth(2).inputValue(), 'missing');
    assert.equal(new URL(page.url()).searchParams.get('keep'), '1');
    const id = await firstId(page);
    await page.locator('#family-table tbody tr').first().locator('a').click();
    await page.waitForURL('**/families/' + id + '.html');
    assert.ok(await page.locator('.description a').count());
    await page.goBack();
    await page.locator('#family-controls:not([hidden])').waitFor();
    await page.fill('#family-query', 'missing-facet-fixture');
    assert.equal(await page.locator('#family-empty').isVisible(), true);
    await page.locator('#reset-families').focus();
    await page.keyboard.press('Enter');
    assert.equal(await controls.nth(0).inputValue(), '');
    assert.equal(await page.locator('#family-query').evaluate(node => node === document.activeElement), true);
    await noOverflow(page);
    await page.locator('.mech-content-legend').scrollIntoViewIfNeeded();
    await page.screenshot({path: path.join(screenshots, 'family-content-' + width + '.png')});
    await ready(page, '/real/index.html?content-citation=unassessed#families');
    assert.equal(await controls.nth(0).inputValue(), 'unassessed');
    assert.equal(await page.locator('#family-empty').isVisible(), true);
    assert.equal(await page.locator('#family-table tbody tr').count(), 0);
    assert.match(await controls.nth(0).locator('option:checked').innerText(), /Not assessed \(0\)/);
    await page.locator('#reset-families').click();
    assert.equal(new URL(page.url()).searchParams.has('content-citation'), false);
    assert.match(await page.locator('#family-count').innerText(), new RegExp('^' + source.length.toLocaleString('en-US')));
    await context.close();
  }
  const unenhanced = await browser.newContext({javaScriptEnabled: false});
  const page = await unenhanced.newPage();
  await page.goto(siteURL('/real/browse/2.html'));
  const cards = page.locator('#family-table tbody tr');
  assert.equal(await cards.count(), 50);
  for (const card of await cards.all()) {
    const id = await card.getAttribute('id');
    const strip = card.locator('.mech-content-strip');
    assert.deepEqual(await strip.locator(':scope > span').evaluateAll(nodes => nodes.map(n => n.dataset.state || 'missing')),
      [...vectors.get(id)].map(mark => states[mark]));
    assert.ok((await strip.ariaSnapshot()).includes('Citation in description:'));
  }
  assert.equal(await page.locator('.mech-content-legend').isVisible(), true);
  await unenhanced.close();
});

test('sequence examples retain provenance and FASTA on desktop and mobile', async () => {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({viewport: {width, height: 900}});
    const page = await context.newPage();
    await page.goto(origin + '/families/PF00001.html');
    const section = page.locator('#protein-examples');
    await section.scrollIntoViewIfNeeded();
    assert.match(await section.innerText(), /not functional evidence/);
    await section.locator('summary').first().click();
    assert.equal(await section.getByText('FixtureMech: fixture:1').isVisible(), true);
    const download = page.waitForEvent('download');
    await section.getByRole('link', {name: 'FASTA', exact: true}).click();
    const result = await download;
    assert.equal(result.suggestedFilename(), 'PF00001.fasta');
    assert.match(fs.readFileSync(await result.path(), 'utf8'), /MACDEFGHIK/);
    await noOverflow(page);
    await page.screenshot({path: path.join(screenshots, `protein-examples-${width}.png`)});
    await page.goto(origin + '/families/PF00002.html');
    assert.match(await page.locator('#protein-examples').innerText(), /No sibling protein candidate/);
    await context.close();
  }
});

test('sorting, full-corpus search, filters, counts, URL state, reload and back', async () => {
  const context = await browser.newContext({viewport: {width: 1440, height: 900}});
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await ready(page);
  assert.equal(await firstId(page), 'PF00123');
  assert.equal(await page.locator('#family-table tbody tr').count(), 50);
  await page.selectOption('#family-sort', 'proteins-asc');
  assert.equal(await firstId(page), 'PF00002');
  await page.selectOption('#family-sort', 'pfam_id-asc');
  assert.equal(await firstId(page), 'PF00001');
  const tableViewport = page.locator('#family-table').locator('..');
  await tableViewport.evaluate(element => { element.scrollTop = element.scrollHeight; });
  assert.ok(await tableViewport.evaluate(element => element.scrollTop > 0));
  await page.click('#next-families');
  assert.equal(await firstId(page), 'PF00051');
  assert.equal(await tableViewport.evaluate(element => element.scrollTop), 0);
  assert.equal(await page.locator('#family-table tbody tr').first().evaluate(element => {
    const row = element.getBoundingClientRect();
    const viewport = element.closest('.table-wrap').getBoundingClientRect();
    return row.top >= viewport.top && row.bottom <= viewport.bottom;
  }), true);
  assert.equal(new URL(page.url()).searchParams.get('page'), '2');
  await page.reload();
  await page.locator('#family-controls:not([hidden])').waitFor();
  assert.equal(await firstId(page), 'PF00051');
  await page.fill('#family-query', 'IPR000120');
  assert.match(await page.locator('#family-count').innerText(), /^1 of 123/);
  assert.equal(await firstId(page), 'PF00120');
  await page.fill('#family-query', 'Fixture family 005');
  assert.equal(await firstId(page), 'PF00005');
  await page.goBack();
  assert.equal(await page.inputValue('#family-query'), 'IPR000120');
  assert.equal(await firstId(page), 'PF00120');
  await page.selectOption('#seed-filter', 'UNKNOWN_CANDIDATE');
  assert.match(await page.locator('#family-count').innerText(), /^0 of 123/);
  assert.equal(await page.locator('#family-empty').isVisible(), true);
  await page.click('#reset-families');
  assert.match(await page.locator('#family-count').innerText(), /^123 of 123/);
  await page.selectOption('#characterization-filter', 'UNSCORED');
  await page.selectOption('#seed-filter', 'KNOWN_HISTORICAL_DUF');
  assert.match(await page.locator('#family-count').innerText(), /^23 of 123/);
  await page.reload();
  await page.locator('#family-controls:not([hidden])').waitFor();
  assert.equal(await page.inputValue('#seed-filter'), 'KNOWN_HISTORICAL_DUF');
  assert.equal(await page.inputValue('#characterization-filter'), 'UNSCORED');
  await noOverflow(page);
  assert.deepEqual(errors, []);
  await context.close();
});

test('direct UniProt examples and zero-result queries on desktop and mobile', async () => {
  const payload = JSON.parse(fs.readFileSync(path.join(realSite, 'index.json'), 'utf8'));
  const dataset = payload.provenance?.protein_examples;
  const scenarios = [{prefix: '/', example: 'PF00004', empty: 'PF00003'}];
  if (dataset?.source?.kind === 'DIRECT_UNIPROT_GAP_DISCOVERY') {
    const rows = JSON.parse(fs.readFileSync(path.join(realSite, dataset.local_source), 'utf8'));
    const example = rows.find(row => row.direct_discovery && row.examples.length);
    const empty = rows.find(row => row.status === 'NO_UNIPROT_MEMBERS');
    assert.ok(example, 'the retained direct discovery has sequence examples');
    scenarios.push({prefix: '/real/', example: example.pfam_id, empty: empty?.pfam_id});
  }
  for (const width of [1440, 390]) {
    const context = await browser.newContext({viewport: {width, height: 900}});
    const page = await context.newPage();
    for (const scenario of scenarios) {
      await page.goto(origin + `${scenario.prefix}families/${scenario.example}.html`);
      const section = page.locator('#protein-examples');
      await section.scrollIntoViewIfNeeded();
      assert.match(await section.innerText(), /not a representative or reviewed-only sample/);
      await section.locator('summary').first().click();
      const query = section.getByRole('link', {name: 'UniProt family search, rank 1', exact: true});
      assert.equal(await query.isVisible(), true);
      assert.equal(new URL(await query.getAttribute('href')).searchParams.get('query'),
        `xref:pfam-${scenario.example}`);
      const download = page.waitForEvent('download');
      await section.getByRole('link', {name: 'FASTA', exact: true}).click();
      const result = await download;
      assert.equal(result.suggestedFilename(), `${scenario.example}.fasta`);
      assert.match(fs.readFileSync(await result.path(), 'utf8'), /sequence_version=/);
      await noOverflow(page);
      await section.screenshot({path: path.join(screenshots,
        `direct-${scenario.example}-${width}.png`)});
      if (scenario.empty) {
        await page.goto(origin + `${scenario.prefix}families/${scenario.empty}.html`);
        const empty = page.locator('#protein-examples');
        assert.match(await empty.innerText(), /zero members/);
        assert.equal(await empty.getByRole('link', {name: 'FASTA', exact: true}).count(), 0);
        assert.equal(await empty.getByRole('link', {name: 'UniProt family query', exact: true}).count(), 1);
        await noOverflow(page);
        await empty.screenshot({path: path.join(screenshots,
          `direct-empty-${scenario.empty}-${width}.png`)});
      }
    }
    await context.close();
  }
});

test('actual generated corpus controls restore state and show the first row after pagination', async () => {
  const payload = JSON.parse(fs.readFileSync(path.join(realSite, 'index.json'), 'utf8'));
  const sorted = [...payload.families].sort((a, b) => a.pfam_id.localeCompare(b.pfam_id));
  for (const width of [1440, 390]) {
    const context = await browser.newContext({viewport: {width, height: 900}});
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await ready(page, '/real/index.html');
    await page.selectOption('#family-sort', 'pfam_id-asc');
    assert.equal(await firstId(page), sorted[0].pfam_id);
    if (sorted.length > 50) {
      const viewport = page.locator('#family-table').locator('..');
      await viewport.evaluate(element => { element.scrollTop = element.scrollHeight; });
      assert.ok(await viewport.evaluate(element => element.scrollTop > 0));
      await page.click('#next-families');
      assert.equal(await viewport.evaluate(element => element.scrollTop), 0);
      assert.equal(await firstId(page), sorted[50].pfam_id);
      await page.reload();
      await page.locator('#family-controls:not([hidden])').waitFor();
      assert.equal(await firstId(page), sorted[50].pfam_id);
    }
    const target = sorted.find(row => row.pfam_id === 'PF04149') || sorted[0];
    await page.selectOption('#seed-filter', target.unknown_status);
    await page.selectOption('#characterization-filter', target.characterization_status || 'UNSCORED');
    await page.fill('#family-query', target.pfam_id);
    assert.equal(await firstId(page), target.pfam_id);
    assert.equal(await page.locator('#family-table tbody tr').count(), 1);
    await page.locator('#family-table tbody tr a').first().click();
    await page.waitForURL(`**/families/${target.pfam_id}.html`);
    await page.goBack();
    await page.locator('#family-controls:not([hidden])').waitFor();
    assert.equal(await page.inputValue('#family-query'), target.pfam_id);
    assert.equal(await page.inputValue('#seed-filter'), target.unknown_status);
    await page.reload();
    await page.locator('#family-controls:not([hidden])').waitFor();
    assert.equal(await firstId(page), target.pfam_id);
    await noOverflow(page);
    assert.deepEqual(errors, []);
    await context.close();
  }
});

test('stable category pages, legacy record hashes and no-JS catalogue pagination', async () => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await ready(page, '/category/unknown_candidate.html');
  assert.match(await page.locator('#family-count').innerText(), /^100 of 123/);
  await page.fill('#family-query', 'unmatchable');
  await page.click('#reset-families');
  assert.equal(await page.inputValue('#seed-filter'), 'UNKNOWN_CANDIDATE');
  await page.goto(origin + '/index.html#PF00001');
  await page.waitForURL('**/families/PF00001.html');
  assert.match(await page.locator('h1').innerText(), /PF00001/);
  await context.close();
  const plain = await browser.newContext({javaScriptEnabled: false, viewport: {width: 390, height: 844}});
  const staticPage = await plain.newPage();
  await staticPage.goto(origin + '/index.html');
  assert.equal(await staticPage.locator('#family-table tbody tr').count(), 50);
  await staticPage.locator('#static-pagination a').nth(2).click();
  assert.equal(await staticPage.locator('#family-table tbody tr').count(), 23);
  await noOverflow(staticPage);
  await plain.close();
});

test('failed or malformed catalogue fetch retains static navigation and explains unapplied search', async () => {
  for (const failure of ['http', 'malformed']) {
    const context = await browser.newContext();
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/catalogue.json', route => route.fulfill(failure === 'http' ?
      {status: 503, body: 'Unavailable'} : {status: 200, contentType: 'application/json', body: '{"broken":true}'}));
    await page.goto(origin + '/index.html?q=PF00001');
    await page.locator('#catalogue-error:not([hidden])').waitFor();
    assert.match(await page.locator('#catalogue-error').innerText(), /parameters have not been applied/);
    assert.equal(await page.locator('#family-table tbody tr').count(), 50);
    assert.equal(await page.locator('#static-pagination').isVisible(), true);
    assert.deepEqual(errors, []);
    await context.close();
  }
});

async function contrastAudit(page) {
  const failures = await page.evaluate(() => {
    const rgba = value => value.match(/[\d.]+/g).map(Number);
    function luminance(rgb) {
      return rgb.slice(0, 3).map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
        .reduce((sum, value, i) => sum + value * [.2126, .7152, .0722][i], 0);
    }
    const bad = [];
    for (const element of document.querySelectorAll('a, p, h1, h2, th, td, label, button, select, input, dt, dd, figcaption, .metric span')) {
      if (!element.checkVisibility() || element.getBoundingClientRect().width === 0) continue;
      const foreground = rgba(getComputedStyle(element).color);
      let ancestor = element, background;
      while (ancestor) {
        const candidate = rgba(getComputedStyle(ancestor).backgroundColor);
        if (candidate.length === 3 || candidate[3] === 1) { background = candidate; break; }
        ancestor = ancestor.parentElement;
      }
      if (!background) continue;
      const values = [luminance(foreground), luminance(background)].sort((a, b) => a - b);
      const ratio = (values[1] + .05) / (values[0] + .05);
      if (ratio < 4.5) bad.push({tag: element.tagName, text: element.textContent.slice(0, 60), ratio});
    }
    return bad;
  });
  assert.deepEqual(failures, [], page.url());
}

async function checkDomainMatches(page, payload, width, theme) {
  const dataset = payload.provenance?.members;
  if (!dataset) return;
  const rows = JSON.parse(fs.readFileSync(path.join(realSite, dataset.local_source), 'utf8'));
  const plotted = rows.filter(row => row.length && row.match_ranges?.length);
  for (const pfam of [...new Set(plotted.map(row => row.pfam_id))]) {
    await page.goto(origin + `/real/families/${pfam}.html#domain-matches`);
    const expected = plotted.filter(row => row.pfam_id === pfam)
      .sort((a, b) => a.uniprot_accession.localeCompare(b.uniprot_accession));
    assert.equal(await page.locator('.domain-track').count(), expected.length);
    for (let i = 0; i < expected.length; i++) {
      const row = expected[i];
      const ranges = row.match_ranges.map(range => range.split('-').map(Number))
        .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const track = page.locator('.domain-track').nth(i);
      assert.equal(await track.getAttribute('aria-label'),
        `${row.uniprot_accession}: matches at residues ${ranges.map(range => range.join('-')).join(', ')} of ${row.length}`);
      const bars = await track.locator('.domain-match').evaluateAll(elements => elements.map(element => ({
        left: parseFloat(element.style.left), width: parseFloat(element.style.width),
        renderedWidth: element.getBoundingClientRect().width,
      })));
      assert.equal(bars.length, ranges.length);
      ranges.forEach(([start, end], j) => {
        assert.ok(Math.abs(bars[j].left - (start - 1) / row.length * 100) < .0001);
        assert.ok(Math.abs(bars[j].width - (end - start + 1) / row.length * 100) < .0001);
        assert.ok(bars[j].renderedWidth > 0);
      });
      assert.equal(await page.locator('.domain-figure').nth(i).getByRole('link', {name: 'Match source'})
        .getAttribute('href'), row.member_source_url);
    }
    await noOverflow(page);
    await contrastAudit(page);
    await page.locator('#domain-matches').screenshot({
      path: path.join(screenshots, `domain-${pfam}-${width}-${theme}.png`),
    });
    await page.getByRole('link', {name: 'Frozen member dataset and attribution'}).click();
    assert.equal(new URL(page.url()).hash, '#member-dataset');
    assert.match(await page.locator('#member-dataset').innerText(), /UniProt Consortium/);
    for (const key of ['local_source', 'local_manifest', 'local_tsv']) {
      if (!dataset[key]) continue;
      const response = await page.request.get(origin + '/real/' + dataset[key]);
      assert.equal(response.status(), 200);
      assert.deepEqual(await response.body(), fs.readFileSync(path.join(realSite, dataset[key])));
    }
  }
}

test('desktop and 390px pages, persisted light/dark/system, contrast, keyboard and screenshots', async () => {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({viewport: {width, height: width === 390 ? 844 : 900}, colorScheme: 'light'});
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    const prefix = '/real/';
    const payload = JSON.parse(fs.readFileSync(path.join(realSite, 'index.json'), 'utf8'));
    const longest = [...payload.families].sort((a, b) => b.name.length - a.name.length)[0].pfam_id;
    const described = [...payload.families].sort((a, b) => b.description.length - a.description.length)[0].pfam_id;
    for (const theme of ['light', 'dark']) {
      await ready(page, prefix + 'index.html');
      await page.selectOption('#theme-control', theme);
      await page.reload();
      await page.locator('#family-controls:not([hidden])').waitFor();
      assert.equal(await page.inputValue('#theme-control'), theme);
      await noOverflow(page);
      await contrastAudit(page);
      await page.screenshot({path: path.join(screenshots, `catalogue-${width}-${theme}.png`), fullPage: true});
      const pages = ['categories.html', 'sources.html', 'cross-mech.html',
        'category/unknown_candidate.html', `families/${longest}.html`, `families/${described}.html`];
      const retained = Object.keys(payload.metadata || {}).find(id => payload.metadata[id].reviews?.length);
      if (retained) pages.push(`families/${retained}.html`);
      if (fs.existsSync(path.join(realSite, 'schema.html'))) pages.push('schema.html');
      for (const relative of pages) {
        await page.goto(origin + prefix + relative);
        if (relative.startsWith('category/')) await page.locator('#family-controls:not([hidden])').waitFor();
        assert.equal(await page.inputValue('#theme-control'), theme);
        await noOverflow(page);
        await contrastAudit(page);
      }
      await page.goto(origin + prefix + `families/${retained || described}.html`);
      await page.screenshot({path: path.join(screenshots, `record-${width}-${theme}.png`), fullPage: true});
      await checkDomainMatches(page, payload, width, theme);
    }
    await page.selectOption('#theme-control', 'system');
    await page.emulateMedia({colorScheme: 'dark'});
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme), 'dark');
    await page.emulateMedia({colorScheme: 'light'});
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme), 'light');
    await page.goto(origin + prefix + 'index.html');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Skip to content');
    assert.deepEqual(errors, []);
    await context.close();
  }
});

test('denied local storage does not break themes or search', async () => {
  const context = await browser.newContext();
  await context.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new Error('storage denied'); };
    Storage.prototype.setItem = () => { throw new Error('storage denied'); };
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await ready(page);
  await page.selectOption('#theme-control', 'dark');
  await page.fill('#family-query', 'PF00001');
  assert.equal(await firstId(page), 'PF00001');
  assert.deepEqual(errors, []);
  await context.close();
});

test('diagram labels fit and evidence links work by keyboard without JavaScript', async () => {
  for (const width of [390, 1280]) {
    const context = await browser.newContext({javaScriptEnabled: false, viewport: {width, height: 900}});
    try {
      const page = await context.newPage();
      await page.goto(origin + '/real/families/PF01940.html');
      const figure = page.locator('figure.causal-diagram').last();
      assert.equal(await figure.locator('.arrow.indirect').count(), 2);
      assert.ok(await figure.locator('g[data-node-id]').evaluateAll(nodes => nodes.every(node => {
        const box = node.querySelector('rect').getBBox();
        return Array.from(node.querySelectorAll('text')).every(label => {
          const ink = label.getBBox();
          return ink.x >= box.x && ink.x + ink.width <= box.x + box.width;
        });
      })));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
      const link = figure.locator('ol a').last();
      const target = (await link.getAttribute('href')).slice(1);
      await link.focus();
      await page.keyboard.press('Enter');
      assert.equal(new URL(page.url()).hash.slice(1), target);
      assert.ok(await page.locator('tr:target details summary').isVisible());
    } finally {
      await context.close();
    }
  }
});

test('causal graphs preserve scoped evidence alongside protein examples on desktop and mobile', async () => {
  const index = JSON.parse(fs.readFileSync(path.join(realSite, 'index.json'), 'utf8'));
  for (const width of [1440, 390]) {
    const context = await browser.newContext({viewport: {width, height: 900}});
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const pfam of ['PF01951', 'PF01969', 'PF01972']) {
      await page.goto(origin + `/real/families/${pfam}.html`);
      const graphs = index.metadata[pfam].record.causal_graphs || [];
      const section = page.locator('#causal-graphs');
      assert.equal(await section.locator('tbody tr').count(), graphs.reduce((n, g) => n + g.edges.length, 0));
      assert.equal(await page.locator('#protein-examples').count(), 1);
      const ids = await page.locator('[id]').evaluateAll(nodes => nodes.map(node => node.id));
      assert.equal(new Set(ids).size, ids.length);
      if (graphs.length) {
        const graph = graphs[0], edge = graph.edges[0];
        const row = section.locator(`[id="causal-edge.${graph.graph_id}.${edge.edge_id}"]`);
        assert.equal(await row.locator('.causal-relation').innerText(), edge.predicate.replaceAll('_', ' '));
        assert.ok((await row.innerText()).includes(edge.support));
        await row.locator('summary').click();
        assert.equal(await row.locator('details').getAttribute('open'), '');
        assert.ok((await row.innerText()).includes(edge.evidence[0].snippet));
        await row.locator('summary').click();
        assert.equal(await row.locator('details').getAttribute('open'), null);
        assert.ok((await section.innerText()).includes(graph.limitations));
        await section.scrollIntoViewIfNeeded();
        await page.screenshot({path: path.join(screenshots, `causal-${pfam}-${width}.png`)});
      } else {
        assert.match(await section.innerText(), /not evidence of absence/);
      }
      await noOverflow(page);
    }
    assert.deepEqual(errors, []);
    await context.close();
  }
});

// #279 / PR #471: the published PF01986 page must show every scoped hypothesis,
// its retained evidence snippet and limitations, and checkpoint-pinned source links.
test('PF01986 hypotheses, evidence and pinned sources render on desktop and mobile', async () => {
  const index = JSON.parse(fs.readFileSync(path.join(realSite, 'index.json'), 'utf8'));
  const pins = JSON.parse(fs.readFileSync(path.join(root, 'conf', 'site_source_pins.json'), 'utf8'));
  const graphs = index.metadata.PF01986.record.causal_graphs;
  assert.equal(graphs.length, 2);
  for (const width of [1440, 390]) {
    const context = await browser.newContext({viewport: {width, height: width === 390 ? 844 : 900}});
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(origin + '/real/families/PF01986.html');
    const section = page.locator('#causal-graphs');
    assert.equal(await section.locator('tbody tr').count(), graphs.reduce((n, g) => n + g.edges.length, 0));
    for (const graph of graphs) {
      assert.equal(graph.scope_status, 'HYPOTHETICAL');
      assert.ok((await section.innerText()).includes(graph.limitations), graph.graph_id);
      for (const edge of graph.edges) {
        const row = section.locator(`[id="causal-edge.${graph.graph_id}.${edge.edge_id}"]`);
        assert.equal(await row.count(), 1);
        assert.equal(edge.support, 'HYPOTHESIZED');
        assert.ok((await row.innerText()).includes(edge.support));
        assert.ok(edge.evidence.length >= 1, edge.edge_id);
        await row.locator('summary').click();
        assert.equal(await row.locator('details').getAttribute('open'), '');
        for (const evidence of edge.evidence) {
          assert.ok(evidence.snippet && (await row.innerText()).includes(evidence.snippet), evidence.snippet);
          assert.ok(await row.locator(`a[href="${evidence.source_url}"]`).count() >= 1, evidence.source_url);
        }
        await row.locator('summary').click();
      }
    }
    const repo = 'https://github.com/CultureBotAI/DUFMech/blob/';
    for (const [fragment, minimum] of [['/history/records/PF01986/', 4],
      ['/reviews/structured/', 3], ['/data/families/PF01986.yaml', 1]]) {
      const hrefs = await page.locator(`a[href^="${repo}"][href*="${fragment}"]`)
        .evaluateAll(nodes => nodes.map(node => node.getAttribute('href')));
      assert.ok(hrefs.length >= minimum, `${fragment}: ${hrefs.length}`);
      for (const href of hrefs) assert.ok(href.startsWith(`${repo}${pins.commit}/`), href);
    }
    await section.scrollIntoViewIfNeeded();
    await page.screenshot({path: path.join(screenshots, `causal-PF01986-${width}.png`)});
    await noOverflow(page);
    assert.deepEqual(errors, []);
    await context.close();
  }
});
