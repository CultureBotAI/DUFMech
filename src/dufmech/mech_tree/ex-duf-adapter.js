/* Read the native DUFMech catalogue. Curation status groups the families. */
(() => {
  "use strict";
  const container = document.getElementById("family-tree");
  const scope = container.dataset.seed || "";
  const title = document.querySelector("h1").textContent;
  // The viewer uses the fragment for its selection. Skip navigation moves focus only.
  document.querySelector(".mt-skip").addEventListener("click", event => {
    event.preventDefault();
    document.getElementById("main").focus();
  });
  let index;
  const interproEntries = new Map();

  async function groups() {
    const response = await fetch("catalogue.json");
    if (!response.ok) throw new Error("Cannot read the family catalogue");
    const {fields, rows} = await response.json();
    const columns = Object.fromEntries(fields.map((field, i) => [field, i]));
    for (const key of ["pfam_id", "name", "short_name", "unknown_status", "curation_status", "interpro_id"]) {
      if (!(key in columns)) throw new Error("Missing catalogue field " + key);
    }
    const records = [];
    for (const row of rows) {
      const seed = row[columns.unknown_status];
      if (scope && seed !== scope) continue;
      const id = row[columns.pfam_id];
      const interpro = row[columns.interpro_id];
      const relations = [];
      if (/^IPR[0-9]{6}$/.test(interpro)) {
        const url = "https://www.ebi.ac.uk/interpro/entry/InterPro/" + interpro + "/";
        const label = "Integrated InterPro entry";
        relations.push({predicate: "interpro_id", target: interpro, label, url});
        interproEntries.set(interpro, {id: interpro, label, url, relations: []});
      }
      records.push({
        id, label: row[columns.name] || row[columns.short_name] || id,
        group: seed, categories: [row[columns.curation_status]],
        url: "families/" + id + ".html", relations,
      });
    }
    index = createPortableTree({title, records});
    return index.groups().map(group => ({
      ...group, label: {EX_DUF: "Ex-DUF", KNOWN_HISTORICAL_DUF: "Known historical DUF",
        UNKNOWN_CANDIDATE: "Unknown candidate"}[group.id] || group.id,
      children: group.children.map(category => ({
        ...category, label: category.id[0] + category.id.slice(1).toLowerCase().replaceAll("_", " "),
      })),
    }));
  }

  MechTree.mount(container, {
    title, groups, groupsPartitionRecords: true,
    records: (...args) => index.records(...args),
    record(id) {
      const family = index.record(id);
      if (!family) return interproEntries.get(id);
      // DUFMech also supplies local detail views for the referenced InterPro IDs.
      for (const relation of family.relations) {
        if (interproEntries.has(relation.target)) relation.targetLocal = true;
      }
      return family;
    },
  });
})();
