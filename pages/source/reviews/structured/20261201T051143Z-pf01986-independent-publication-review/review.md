# Independent adversarial publication review of PF01986 MJ0613 repair hypotheses

- Review: 20261201T051143Z-pf01986-independent-publication-review
- Repository: CultureBotAI/DUFMech
- Started UTC: 2026-12-01T04:46:35Z
- Finished UTC: 2026-12-01T05:11:43Z
- Reviewer: Claude Opus 5.5 subagent (claude-opus-5-5) (independent)
- Completion: completed
- Verdict: pass_with_limitations
- Scientific review: true

## Summary

Both retained snippets occur verbatim, once each, in the COG1833 subsection of the open-access full text (PMC1564403), and the surrounding sentences propose exactly the two alternatives the graphs encode. The cache sha256 equals the actual evidence file hash. HYPOTHESIZED, COMPUTATIONAL, UNRESOLVED and HYPOTHETICAL labels are appropriately bounded; no activity is attributed to the DUF123 region alone and no family-wide claim is made. Q58030 identity, length 344, taxon 243232 and sequence hash reconfirmed. No blocker or major finding; four minor/informational observations and two re-confirmed open research gaps remain. The record stays IN_PROGRESS.

## Scope And Provenance

Independent adversarial scientific review of the two HYPOTHETICAL PF01986 causal graphs, their retained quotations and cache, reference identity and the two OPEN discussions, as required by issue 279 before publication.

Selection: Single record PF01986 as returned by native inspect; restored PR 280 overlay, projection and evidence extracts in the working tree.
Coverage: full; 1 reviewed / 1 in the declared population.
Source: working_tree at Git base a030cca0dae2771e961ae12474c24c47a32b1363.
Working-tree hashes do not imply those bytes were committed.

| Target | Path / selector | Kind | Label |
| --- | --- | --- | --- |
| PF01986 | data/families/PF01986.yaml | generated | PF01986 |

## Validation

| Check | Status | Required | Targets | Result |
| --- | --- | --- | --- | --- |
| Native record inspection | passed | True | PF01986 | Returned frozen snapshot, overlay, projection and structured source/targets; overlay and projection causal graphs and discussions are identical. |
| Evidence cache sha256 | passed | True | PF01986 | 87efe2247a4fb3137438da568c8950b3623093fbe75417a9855038bf0e2690da, equal to cache_sha256 on both edges. |
| Snippet verbatim match in open-access full text | passed | True | PF01986 | Each snippet occurs exactly once, both in the COG1833 subsection. XML sha256 0faf78669e2c4d4b42f25e2ed807ca17a4dde139f03ab5694ef3f3d2e423e6c1. |
| UniProt Q58030 identity | passed | True | PF01986 | Reviewed entry, length 344, taxon 243232, ordered locus MJ0613, sequence MD5 and SHA256 equal the retained values; entry version is now 134. |
| NCBI GI identities named in the paper | passed | False | PF01986 | GI 15668794 is NP_247597.1, 344 aa, taxon 243232, replaced by WP_010870118.1. GI 45358100 is NP_987657.1, 356 aa, locus_tag MMP0537. |
| Aravind 1999 full text through Europe PMC REST | failed | False | PF01986 | curl exit 0 but HTTP 500; the paper is not in the open-access subset. Coverage gap persists; not negative evidence. |

## Scientific And Domain Assessments

### quotation-and-cache-integrity

evidence: supported. Targets: PF01986.

Both snippets are verbatim, unique and in the COG1833 subsection. The context proposes exactly the two encoded alternatives, and the cache hash matches.

### support-labels-and-scope

graph: supported. Targets: PF01986.

The source uses could and for instance and leaves BER involvement undetermined. HYPOTHESIZED, UNRESOLVED and HYPOTHETICAL are proportionate. COMPUTATIONAL fits a proposal motivated by sequence and domain analysis. Joint prerequisites stay in one node, the graphs are marked as alternatives, and no activity is assigned to 233-343 alone. Restricting the source's fused-or-complex proposal to the fusion is a narrowing, not inflation.

### reference-identity

identity: supported. Targets: PF01986.

Q58030 is MJ0613 from taxon 243232 with 344 aa and an unchanged sequence. The paper's GI 15668794 resolves to the same protein. The PF01986 to COG1833 bridge is curator inference through the Q58030 annotation, overlapping the GIY-YIG feature 229-328. Pfam 233-343 was not independently re-fetched.

### open-discussions

completeness: supported. Targets: PF01986.

Both discussions are accurate and correctly OPEN. No activity assay was found, Aravind 1999 is still inaccessible through open routes, and the M. maripaludis locus pairing is unresolved; GI 45358100 currently carries locus_tag MMP0537.

## Findings

### experimental-discrimination: Establish experimental activity and discriminate repair alternatives

minor / open / confirmed; issue key: pf01986-experimental-discrimination.

The bounded search found no DUF123 or MJ0613 activity assay. Both routes remain hypotheses, and discussion duf123-experimental-discrimination correctly stays OPEN. Research gap; no pre-publication edit is required.

### primary-and-member-coverage: Complete original-source review and additional member mappings

minor / open / confirmed; issue key: pf01986-primary-and-member-coverage.

Aravind 1999 (PMC148307) is not open access; Europe PMC REST full text returned HTTP 500. New data for the open discussion is that GI 45358100 resolves to NP_987657.1 with locus_tag MMP0537, not the MMP0538 printed in the paper. It has a 356-aa Nth plus COG1833 architecture. Pairing still unresolved; no pre-publication edit is required.

### uniprot-entry-version-drift: family_mapping pins UniProt entry 133; current entry is 134

informational / open / confirmed; issue key: pf01986-uniprot-entry-version-drift.

Q58030 is now entry version 134, annotation updated 2026-11-04. Sequence version 2 and the sequence hashes are unchanged, so the mapping still denotes the same protein. Optional refresh of the wording.

### snippet-anchor-coverage: Quotation anchors do not by themselves carry each edge's object or subject

minor / open / confirmed; issue key: pf01986-snippet-anchor-coverage.

The H1 anchor omits the words that the functions are used to cleave DNA on both sides of the damage. The H2 anchor omits that an exonuclease performs the action. The relation is only recoverable from the source. The source is CC BY, so a longer exact quotation is possible. Wording/provenance observation; not required before publication.

### publisher-locator-only: Edge source_url points only to the publisher page

informational / open / confirmed; issue key: pf01986-publisher-locator-only.

The open-access PMC1564403 / PMID 16646971 copy contains the same text. The PDF page/column locator and PDF sha256 could not be verified without publisher access. Adding the PMC locator would ease independent rechecks.

### duf-to-cog-bridge: Source never names DUF123 or PF01986

informational / open / confirmed; issue key: pf01986-duf-to-cog-bridge.

The COG1833 GIY-YIG to PF01986 correspondence is curator inference through the Q58030 annotations. It is acceptable because the graphs ground on the whole fusion, but the projection should not be read as a DUF123-specific claim.

## Recommended Actions And Acceptance Checks

### research-followups

Continue the two open research gaps with primary evidence; optional wording refreshes for entry version, PMC locator and longer anchors.

- Authenticate the MMP0537 versus MMP0538 pairing against current genome annotation.
- Inspect Aravind 1999 full text through a permitted route.
- Any snippet change keeps an exact match and a recomputed cache hash.

## Category Boundaries


## Evidence

| Evidence | Reference / locator | Support | Observation |
| --- | --- | --- | --- |
| primary | doi:10.1186/1471-2164-7-98 (PMID 16646971, PMC1564403); https://www.ebi.ac.uk/europepmc/webservices/rest/PMC1564403/fullTextXML, Results, COG1833 subsection | supports | The text states that the fused COG1833 variant or an Endonuclease III plus standalone GIY-YIG complex could use the AP lyase and nuclease functions to cleave DNA on both sides of the damage, by analogy to UvrC. It then says the GIY-YIG domain could also perform some other role, for instance an exonuclease that creates a single-stranded gap starting from the AP-lyase nick. It notes that BER involvement remains to be determined. The paper does not name DUF123 or PF01986. It identifies MJ0613 (GI 15668794) and the M. maripaludis fusion (GI 45358100, MMP0538). Europe PMC lists the license as CC BY. |
| cache | evidence/PF01986/dunin-horkawicz-2006.txt; lines 15-31 | supports | Curator-written note containing both 8-word anchors verbatim and an interpretation consistent with the source. It is not itself a source excerpt that includes the surrounding sentences. |
| overlay | curation/families/PF01986.yaml; causal_graphs and discussions | context_only | Two HYPOTHETICAL graphs, one edge each, HYPOTHESIZED, COMPUTATIONAL, UNRESOLVED, grounded only on UniProtKB:Q58030; two OPEN CURATION_TODO discussions. |
| uniprot | UniProtKB:Q58030; https://rest.uniprot.org/uniprotkb/Q58030.json | supports | Swiss-Prot entry version 134, sequence version 2, last annotation update 2026-11-04. Length 344, MD5 E36112506BB57CE33473562458100E0C, sequence SHA256 daca64ae3507e2624fb4e0570eb229859c6c7cfbf560062dfb8f60f8f0bb9fd5. Organism M. jannaschii DSM 2661, taxon 243232, locus MJ0613. GIY-YIG domain feature 229-328; Fe-S binding sites 184, 190, 193 and 201; Pfam cross-references PF01986, PF00633 and PF00730; name and EC are HAMAP-Rule MF_00942. |
| ncbi | NCBI Protein GI 15668794 and GI 45358100; eutils esummary and efetch (GenPept) for those GIs | partial | GI 15668794 is NP_247597.1, M. jannaschii DSM 2661, 344 aa, replaced by WP_010870118.1, the RefSeq cross-reference on Q58030. GI 45358100 is NP_987657.1, M. maripaludis S2, 356 aa, gene nth1, locus_tag MMP0537. It has an Nth region at 38-217 and a COG1833 region at 242-355 and is replaced by WP_011170481.1. This record does not corroborate the paper's MMP0538 label. |
| search | Europe PMC REST keyword search; query "MJ0613" OR "COG1833" OR "DUF123" OR "PF01986"; plus EXT_ID 9973609 | context_only | Six hits. Only PMC1564403 and the already excluded CMASA paper are relevant; none was an activity study. Aravind 1999 is PMC148307, not open access; full text unavailable through REST. Bounded search, not a literature census. |
| duf-projection-pf01986 | data/families/PF01986.yaml; dufmech-reviewed-projection-v1 | context_only | Byte-exact projection retained at save for digest verification, not scientific assessment. |

## Limits And Additional Notes

- LLM agent review, independent of the author but not human expert approval.
- Pfam match 233-343, ENA AAB98606.1 translation identity, the 3BDV/PF06821 exclusion and the publisher PDF hash, page and column were not independently re-verified.
- GitHub issues 277, 278 and 279 were not consulted, by instruction.
- Native QC, schema and site-pin suites were not run; scientific scope only.
- The Europe PMC search is bounded keyword coverage, not a literature census.
- Time-boxed to about 25 minutes.

## Complete Structured Record

The sibling review.yaml is authoritative.

```yaml
repository: CultureBotAI/DUFMech
kind: record
source:
  git_revision: a030cca0dae2771e961ae12474c24c47a32b1363
  state: working_tree
  snapshot_id: interpro-pfam-duf-2026-10-10
  inputs:
  - path: curation/families/PF01986.yaml
    role: context
    sha256: 3a23ef38a59653e3287549d327720c5c408ce1e832a0fd031ce4caa14c25d170
  - path: data/families/PF01986.yaml
    role: target
    sha256: 3fc1de8c6eeebf4a275f15b464231bdb8d3887579b04c3418567e520dd463d75
  - path: data/worklists/interpro-pfam-duf-2026-10-10.json
    role: context
    sha256: 17fb625876c9326ed284263a47bcd84e0d7844a31c040dc06cd2260c36f1c383
  - path: data/worklists/interpro-pfam-duf-2026-10-10.manifest.json
    role: context
    sha256: 31c07ffb6a169c851ea0e6e9dd527a10c04028eafeb29187bd62dc2ae848696e
  - path: data/worklists/interpro-pfam-duf-2026-10-10.tsv
    role: context
    sha256: be023c8dd9d8d3864926b5032d6f7e87a884b1a567391696822dbbecc692dae7
targets:
- target_id: PF01986
  path: data/families/PF01986.yaml
  label: PF01986
  kind: generated
  record_class: FamilyRecord
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF01986.yaml
    role: Maintained scientific overlay; create only with authorized curation.
  - repository: CultureBotAI/DUFMech
    path: src/dufmech/records.py
    role: Projection generator; frozen snapshot identity is not hand-edited.
  semantic_digest:
    algorithm: dufmech-record-content-v1
    sha256: b3c60716859be55d21abc70488df04feb0dffd3658316dd8a5de3408614093d4
    description: Canonical JSON SHA-256 of effective FamilyRecord excluding only curation_status,
      review_id and curation_events.
schema_version: 1.0.0
review_id: 20261201T051143Z-pf01986-independent-publication-review
title: Independent adversarial publication review of PF01986 MJ0613 repair hypotheses
started_at: '2026-12-01T04:46:35Z'
finished_at: '2026-12-01T05:11:43Z'
reviewer:
  identity: Claude Opus 5.5 subagent (claude-opus-5-5)
  kind: agent
  model: claude-opus-5-5
  independence: independent
  independence_basis: Different agent and model from Codex, which authored the PF01986
    overlay, the evidence extracts and both earlier reviews (20261016T093144Z and
    20261016T095834Z). This reviewer did not author or edit any of them and re-read
    the primary source through a different public route (Europe PMC open-access XML,
    not the publisher PDF). Still an LLM agent, not independent human expert approval.
skill: .claude/skills/review-yaml-record/SKILL.md
completion: completed
verdict: pass_with_limitations
native_verdict: NEEDS_FOLLOWUP
scientific_review: true
summary: Both retained snippets occur verbatim, once each, in the COG1833 subsection
  of the open-access full text (PMC1564403), and the surrounding sentences propose
  exactly the two alternatives the graphs encode. The cache sha256 equals the actual
  evidence file hash. HYPOTHESIZED, COMPUTATIONAL, UNRESOLVED and HYPOTHETICAL labels
  are appropriately bounded; no activity is attributed to the DUF123 region alone
  and no family-wide claim is made. Q58030 identity, length 344, taxon 243232 and
  sequence hash reconfirmed. No blocker or major finding; four minor/informational
  observations and two re-confirmed open research gaps remain. The record stays IN_PROGRESS.
scope:
  description: Independent adversarial scientific review of the two HYPOTHETICAL PF01986
    causal graphs, their retained quotations and cache, reference identity and the
    two OPEN discussions, as required by issue 279 before publication.
  selection: Single record PF01986 as returned by native inspect; restored PR 280
    overlay, projection and evidence extracts in the working tree.
  coverage: full
  population_size: 1
  reviewed_target_ids:
  - PF01986
  exclusions:
  - target: Publisher PDF, page and column locators and PDF sha256
    reason: Publisher sites were out of bounds for this review; the Europe PMC XML
      was used instead.
  - target: Native QC, schema and site-pin suites
    reason: Not run within the time box; this review assesses scientific content only.
  - target: Other DUF123 members and a systematic literature census
    reason: Only a bounded Europe PMC keyword search was run.
checks:
- check_id: inspect
  name: Native record inspection
  command: uv run --locked dufmech-review inspect record PF01986
  status: passed
  required: true
  exit_code: 0
  summary: Returned frozen snapshot, overlay, projection and structured source/targets;
    overlay and projection causal graphs and discussions are identical.
  target_ids:
  - PF01986
  evidence_ids:
  - overlay
- check_id: cache-hash
  name: Evidence cache sha256
  command: shasum -a 256 evidence/PF01986/dunin-horkawicz-2006.txt
  status: passed
  required: true
  exit_code: 0
  summary: 87efe2247a4fb3137438da568c8950b3623093fbe75417a9855038bf0e2690da, equal
    to cache_sha256 on both edges.
  target_ids:
  - PF01986
  evidence_ids:
  - cache
- check_id: snippet-verbatim
  name: Snippet verbatim match in open-access full text
  command: python3 -I -c (ElementTree itertext, whitespace-normalised, str.count of
    each snippet) on .temp/cw-review/dl/PMC1564403.xml
  status: passed
  required: true
  exit_code: 0
  summary: Each snippet occurs exactly once, both in the COG1833 subsection. XML sha256
    0faf78669e2c4d4b42f25e2ed807ca17a4dde139f03ab5694ef3f3d2e423e6c1.
  target_ids:
  - PF01986
  evidence_ids:
  - primary
- check_id: uniprot-identity
  name: UniProt Q58030 identity
  command: curl https://rest.uniprot.org/uniprotkb/Q58030.json, then python3 -I parse
  status: passed
  required: true
  exit_code: 0
  summary: Reviewed entry, length 344, taxon 243232, ordered locus MJ0613, sequence
    MD5 and SHA256 equal the retained values; entry version is now 134.
  target_ids:
  - PF01986
  evidence_ids:
  - uniprot
- check_id: ncbi-gi
  name: NCBI GI identities named in the paper
  command: curl eutils esummary db=protein id=15668794 and id=45358100, efetch id=45358100
    rettype=gp
  status: passed
  required: false
  exit_code: 0
  summary: GI 15668794 is NP_247597.1, 344 aa, taxon 243232, replaced by WP_010870118.1.
    GI 45358100 is NP_987657.1, 356 aa, locus_tag MMP0537.
  target_ids:
  - PF01986
  evidence_ids:
  - ncbi
- check_id: aravind-fulltext
  name: Aravind 1999 full text through Europe PMC REST
  command: curl https://www.ebi.ac.uk/europepmc/webservices/rest/PMC148307/fullTextXML
  status: failed
  required: false
  exit_code: 0
  summary: curl exit 0 but HTTP 500; the paper is not in the open-access subset. Coverage
    gap persists; not negative evidence.
  target_ids:
  - PF01986
  evidence_ids:
  - search
evidence:
- evidence_id: primary
  kind: primary_source
  reference: doi:10.1186/1471-2164-7-98 (PMID 16646971, PMC1564403)
  locator: https://www.ebi.ac.uk/europepmc/webservices/rest/PMC1564403/fullTextXML,
    Results, COG1833 subsection
  accessed_at: '2026-12-01T04:47:45Z'
  support: supports
  summary: The text states that the fused COG1833 variant or an Endonuclease III plus
    standalone GIY-YIG complex could use the AP lyase and nuclease functions to cleave
    DNA on both sides of the damage, by analogy to UvrC. It then says the GIY-YIG
    domain could also perform some other role, for instance an exonuclease that creates
    a single-stranded gap starting from the AP-lyase nick. It notes that BER involvement
    remains to be determined. The paper does not name DUF123 or PF01986. It identifies
    MJ0613 (GI 15668794) and the M. maripaludis fusion (GI 45358100, MMP0538). Europe
    PMC lists the license as CC BY.
- evidence_id: cache
  kind: record_content
  reference: evidence/PF01986/dunin-horkawicz-2006.txt
  locator: lines 15-31
  accessed_at: '2026-12-01T04:47:00Z'
  support: supports
  summary: Curator-written note containing both 8-word anchors verbatim and an interpretation
    consistent with the source. It is not itself a source excerpt that includes the
    surrounding sentences.
- evidence_id: overlay
  kind: record_content
  reference: curation/families/PF01986.yaml
  locator: causal_graphs and discussions
  accessed_at: '2026-12-01T04:47:00Z'
  support: context_only
  summary: Two HYPOTHETICAL graphs, one edge each, HYPOTHESIZED, COMPUTATIONAL, UNRESOLVED,
    grounded only on UniProtKB:Q58030; two OPEN CURATION_TODO discussions.
- evidence_id: uniprot
  kind: database
  reference: UniProtKB:Q58030
  locator: https://rest.uniprot.org/uniprotkb/Q58030.json
  accessed_at: '2026-12-01T04:47:30Z'
  support: supports
  summary: Swiss-Prot entry version 134, sequence version 2, last annotation update
    2026-11-04. Length 344, MD5 E36112506BB57CE33473562458100E0C, sequence SHA256
    daca64ae3507e2624fb4e0570eb229859c6c7cfbf560062dfb8f60f8f0bb9fd5. Organism M.
    jannaschii DSM 2661, taxon 243232, locus MJ0613. GIY-YIG domain feature 229-328;
    Fe-S binding sites 184, 190, 193 and 201; Pfam cross-references PF01986, PF00633
    and PF00730; name and EC are HAMAP-Rule MF_00942.
- evidence_id: ncbi
  kind: database
  reference: NCBI Protein GI 15668794 and GI 45358100
  locator: eutils esummary and efetch (GenPept) for those GIs
  accessed_at: '2026-12-01T05:05:00Z'
  support: partial
  summary: GI 15668794 is NP_247597.1, M. jannaschii DSM 2661, 344 aa, replaced by
    WP_010870118.1, the RefSeq cross-reference on Q58030. GI 45358100 is NP_987657.1,
    M. maripaludis S2, 356 aa, gene nth1, locus_tag MMP0537. It has an Nth region
    at 38-217 and a COG1833 region at 242-355 and is replaced by WP_011170481.1. This
    record does not corroborate the paper's MMP0538 label.
- evidence_id: search
  kind: search
  reference: Europe PMC REST keyword search
  locator: query "MJ0613" OR "COG1833" OR "DUF123" OR "PF01986"; plus EXT_ID 9973609
  accessed_at: '2026-12-01T05:04:00Z'
  support: context_only
  search_scope: Europe PMC REST search only (metadata plus indexed open-access text),
    one query of four exact terms, page size 50, plus one EXT_ID lookup. No local
    file search; no other databases; non-open-access full texts not searched.
  summary: Six hits. Only PMC1564403 and the already excluded CMASA paper are relevant;
    none was an activity study. Aravind 1999 is PMC148307, not open access; full text
    unavailable through REST. Bounded search, not a literature census.
- evidence_id: duf-projection-pf01986
  kind: record_content
  reference: data/families/PF01986.yaml
  locator: dufmech-reviewed-projection-v1
  accessed_at: '2026-12-01T05:11:43Z'
  support: context_only
  snapshot_sha256: 3fc1de8c6eeebf4a275f15b464231bdb8d3887579b04c3418567e520dd463d75
  quote: "id: Pfam:PF01986\npfam_id: PF01986\nname: Domain of unknown function DUF123\n\
    short_name: DUF123\nseed_status: UNKNOWN_CANDIDATE\ncharacterization_status: UNSCORED\n\
    curation_status: IN_PROGRESS\nsource_url: https://www.ebi.ac.uk/interpro/api/entry/pfam/PF01986\n\
    counters:\n  proteins: 924\n  matches: 931\n  proteomes: 912\n  taxa: 1943\n \
    \ structures: 0\n  alphafold_models: 790\n  domain_architectures: 10\nprovenance:\n\
    \  snapshot_id: interpro-pfam-duf-2026-10-10\n  path: data/worklists/interpro-pfam-duf-2026-10-10.json\n\
    \  sha256: 17fb625876c9326ed284263a47bcd84e0d7844a31c040dc06cd2260c36f1c383\n\
    \  generated_at: '2026-10-10T07:44:21.614711Z'\n  source_url: https://www.ebi.ac.uk/interpro/api/entry/pfam/\n\
    interpro_id: InterPro:IPR002837\ndescription: This archaebacterial domain has\
    \ no known function. It is attached to an endonuclease domain\n  in [swissprot:Q58030].\
    \ The domain contains several conserved cysteines and histidines. This suggests\n\
    \  that the domain may be a zinc binding nucleic acid interaction domain (Bateman\
    \ A unpubl.).\ncuration_history: history/records/PF01986\ndiscussions:\n- discussion_id:\
    \ duf123-experimental-discrimination\n  prompt: Establish whether the appended\
    \ DUF123 region contributes nuclease activity and distinguish the\n    published\
    \ repair alternatives.\n  kind: CURATION_TODO\n  status: OPEN\n  rationale: The\
    \ adopted relations are computationally motivated hypotheses, not observed reactions\
    \ or\n    proof of domain sufficiency.\n  evidence:\n  - reference: doi:10.1186/1471-2164-7-98\n\
    \    supports: PARTIAL\n    evidence_source: primary_publication\n    explanation:\
    \ COG1833 subsection proposes alternative lesion-flanking cleavage and nick-to-gap\
    \ routes\n      without a DUF123 activity assay.\n  posed_by: Codex\n  posed_date:\
    \ '2026-10-16'\n  notes: Authenticate full-length and separated-domain constructs,\
    \ substrate/product identities and protein\n    integrity. Establish catalytic\
    \ residues, metal dependence and physiological repair roles independently.\n \
    \   Do not transfer HAMAP Endonuclease III chemistry or N-terminal Fe-S sites\
    \ into the DUF.\n- discussion_id: duf123-primary-and-member-coverage\n  prompt:\
    \ Extend the primary-source review and resolve additional COG1833 member mappings.\n\
    \  kind: CURATION_TODO\n  status: OPEN\n  rationale: The retained scope is one\
    \ reference fusion and two alternatives, not complete family characterization.\n\
    \  evidence:\n  - reference: doi:10.1186/1471-2164-7-98\n    supports: PARTIAL\n\
    \    evidence_source: primary_publication\n    explanation: MJ0613 is explicitly\
    \ identified; the additional M. maripaludis GI/locus pairing and standalone\n\
    \      partners require separate authentication.\n  posed_by: Codex\n  posed_date:\
    \ '2026-10-16'\n  notes: Original 1999 full text, other primary member studies\
    \ and systematic citation coverage remain\n    incomplete. The CMASA/3BDV hit\
    \ resolves to PF06821/DUF1234 and is excluded. See evidence/PF01986/coverage-and-exclusions.txt;\n\
    \    access failures are not negative evidence.\ncausal_graphs:\n- graph_id: mj0613-lesion-flanking-cleavage-hypothesis\n\
    \  title: Proposed joint MJ0613 activities enable lesion-flanking DNA cleavage\n\
    \  scope: Published COG1833 proposal instantiated for the named MJ0613 fusion,\
    \ not an experimentally tested\n    construct or every DUF123 member.\n  context:\
    \ Methanocaldococcus jannaschii DSM 2661 reference; joint Endonuclease III AP-lyase\
    \ and appended\n    candidate GIY-YIG activities on damaged DNA. No assay temperature,\
    \ buffer, metal or compartment was\n    established for this proposal.\n  family_mapping:\
    \ Q58030 entry133/sequence2 and ENA AAB98606.1 encode the same 344-aa MJ0613 reference;\n\
    \    PF01986 is 233-343 inclusive. The whole fusion also contains the N-terminal\
    \ Endonuclease III region;\n    evidence/PF01986/reference-identity.txt. Reference\
    \ mapping is not domain sufficiency.\n  scope_status: HYPOTHETICAL\n  taxon: NCBITaxon:243232\n\
    \  limitations: A candidate explanation, not measured cleavage, verified base-excision\
    \ repair or UvrC-equivalent\n    specificity. No lesion identity, cleavage positions,\
    \ strand polarity, active residues or metal requirement\n    is assigned. The\
    \ separate nick-to-gap graph is an alternative, not a subsequent step.\n  nodes:\n\
    \  - node_id: joint_activities\n    label: Proposed MJ0613 AP-lyase plus appended\
    \ GIY-YIG activities on damaged DNA\n    node_type: ACTIVITY\n    grounding:\n\
    \    - UniProtKB:Q58030\n  - node_id: flanking_cleavage\n    label: Proposed DNA\
    \ cleavage on both sides of a lesion\n    node_type: PROCESS\n  edges:\n  - edge_id:\
    \ enables-flanking-cleavage\n    subject: joint_activities\n    predicate: enables\n\
    \    object: flanking_cleavage\n    mechanism: The source proposes cooperation\
    \ of the two activities by analogy to UvrC. Both prerequisites\n      remain in\
    \ one node; neither activity alone is asserted sufficient and no catalytic microsteps\
    \ are\n      inferred.\n    directness: UNRESOLVED\n    support: HYPOTHESIZED\n\
    \    evidence_kind: COMPUTATIONAL\n    evidence:\n    - reference: doi:10.1186/1471-2164-7-98\n\
    \      source_url: https://link.springer.com/article/10.1186/1471-2164-7-98\n\
    \      snippet: could use the AP lyase and nuclease functions\n      explanation:\
    \ COG1833 subsection, PDF p.11 left column, H1. Relation is an explicit proposal\
    \ motivated\n        by sequence/domain analysis, not an observed effect.\n  \
    \    cache_path: evidence/PF01986/dunin-horkawicz-2006.txt\n      cache_sha256:\
    \ 87efe2247a4fb3137438da568c8950b3623093fbe75417a9855038bf0e2690da\n- graph_id:\
    \ mj0613-nick-to-gap-hypothesis\n  title: Proposed MJ0613 GIY-YIG exonuclease\
    \ activity extends an AP-lyase nick\n  scope: Alternative COG1833 repair proposal\
    \ instantiated for the MJ0613 fusion; no isolated DUF123 assay\n    or family-wide\
    \ role is asserted.\n  context: Same M. jannaschii reference, conditional on an\
    \ Endonuclease III AP-lyase-generated nick and\n    candidate appended GIY-YIG\
    \ exonuclease activity. No experimentally established reaction conditions\n  \
    \  or processivity.\n  family_mapping: Q58030 entry133/sequence2, 344 aa; exact\
    \ ENA AAB98606.1 translation; PF01986 reference\n    match 233-343. UniProt GIY-YIG\
    \ feature 229-328 is a different annotation interval. See evidence/PF01986/reference-identity.txt.\n\
    \  scope_status: HYPOTHETICAL\n  taxon: NCBITaxon:243232\n  limitations: Alternative\
    \ to lesion-flanking cleavage, not a linked observed pathway. Exonuclease direction,\n\
    \    gap length, lesion substrate, catalytic residues, cofactors and cellular\
    \ role remain unresolved. No\n    causal claim about the C-terminal Cys/His motif\
    \ follows.\n  nodes:\n  - node_id: nick_and_candidate_activity\n    label: AP-lyase-generated\
    \ nick plus proposed MJ0613 GIY-YIG exonuclease activity\n    node_type: ACTIVITY\n\
    \    grounding:\n    - UniProtKB:Q58030\n  - node_id: gapped_dna\n    label: Proposed\
    \ single-stranded DNA gap extending from that nick\n    node_type: STATE\n  edges:\n\
    \  - edge_id: produces-gap-from-nick\n    subject: nick_and_candidate_activity\n\
    \    predicate: produces\n    object: gapped_dna\n    mechanism: The authors propose\
    \ exonucleolytic processing from the Endonuclease III nick as another\n      possible\
    \ GIY-YIG role. The substrate and candidate activity are joint conditions, not\
    \ independently\n      sufficient causes.\n    directness: UNRESOLVED\n    support:\
    \ HYPOTHESIZED\n    evidence_kind: COMPUTATIONAL\n    evidence:\n    - reference:\
    \ doi:10.1186/1471-2164-7-98\n      source_url: https://link.springer.com/article/10.1186/1471-2164-7-98\n\
    \      snippet: creates a single-stranded gap starting from the nick\n      explanation:\
    \ COG1833 subsection, PDF p.11 left column, H2. Explicit alternative mechanism\
    \ proposal;\n        no product-identification or enzyme perturbation experiment\
    \ is supplied.\n      cache_path: evidence/PF01986/dunin-horkawicz-2006.txt\n\
    \      cache_sha256: 87efe2247a4fb3137438da568c8950b3623093fbe75417a9855038bf0e2690da\n\
    curation_events:\n- timestamp: '2026-10-16T09:18:11Z'\n  curator: Codex\n  action:\
    \ REVIEW\n  outcome: needs_followup\n  summary: Retain scoped scientific review\
    \ of DUF123 repair hypotheses and unresolved evidence.\n  history_record: history/records/PF01986/2026-10-16T091811Z-codex-6539d2.yaml\n\
    \  event_index: 0\n  llm_assisted: true\n- timestamp: '2026-10-16T09:18:11Z'\n\
    \  curator: Codex\n  action: CREATE\n  outcome: changed\n  summary: Curate two\
    \ explicitly hypothetical MJ0613 repair alternatives for DUF123.\n  history_record:\
    \ history/records/PF01986/2026-10-16T091811Z-codex-de36d2.yaml\n  event_index:\
    \ 0\n  llm_assisted: true\n- timestamp: '2026-10-16T09:49:38Z'\n  curator: Codex\n\
    \  action: REVIEW\n  outcome: needs_followup\n  summary: Review PF01986 repair\
    \ hypotheses adversarially for PR280\n  history_record: history/records/PF01986/2026-10-16T094938Z-codex-bfb63d.yaml\n\
    \  event_index: 0\n  llm_assisted: true\n"
  summary: Byte-exact projection retained at save for digest verification, not scientific
    assessment.
assessments:
- assessment_id: quotation-integrity
  area: evidence
  topic: quotation-and-cache-integrity
  outcome: supported
  summary: Both snippets are verbatim, unique and in the COG1833 subsection. The context
    proposes exactly the two encoded alternatives, and the cache hash matches.
  target_ids:
  - PF01986
  evidence_ids:
  - primary
  - cache
- assessment_id: support-labels-and-scope
  area: graph
  topic: support-labels-and-scope
  outcome: supported
  summary: The source uses could and for instance and leaves BER involvement undetermined.
    HYPOTHESIZED, UNRESOLVED and HYPOTHETICAL are proportionate. COMPUTATIONAL fits
    a proposal motivated by sequence and domain analysis. Joint prerequisites stay
    in one node, the graphs are marked as alternatives, and no activity is assigned
    to 233-343 alone. Restricting the source's fused-or-complex proposal to the fusion
    is a narrowing, not inflation.
  target_ids:
  - PF01986
  evidence_ids:
  - primary
  - overlay
- assessment_id: identity-grounding
  area: identity
  topic: reference-identity
  outcome: supported
  summary: Q58030 is MJ0613 from taxon 243232 with 344 aa and an unchanged sequence.
    The paper's GI 15668794 resolves to the same protein. The PF01986 to COG1833 bridge
    is curator inference through the Q58030 annotation, overlapping the GIY-YIG feature
    229-328. Pfam 233-343 was not independently re-fetched.
  target_ids:
  - PF01986
  evidence_ids:
  - uniprot
  - ncbi
- assessment_id: discussions
  area: completeness
  topic: open-discussions
  outcome: supported
  summary: Both discussions are accurate and correctly OPEN. No activity assay was
    found, Aravind 1999 is still inaccessible through open routes, and the M. maripaludis
    locus pairing is unresolved; GI 45358100 currently carries locus_tag MMP0537.
  target_ids:
  - PF01986
  evidence_ids:
  - search
  - ncbi
  - overlay
findings:
- finding_id: experimental-discrimination
  issue_key: pf01986-experimental-discrimination
  title: Establish experimental activity and discriminate repair alternatives
  description: The bounded search found no DUF123 or MJ0613 activity assay. Both routes
    remain hypotheses, and discussion duf123-experimental-discrimination correctly
    stays OPEN. Research gap; no pre-publication edit is required.
  category: completeness
  severity: minor
  status: open
  certainty: confirmed
  target_ids:
  - PF01986
  field_paths:
  - discussions
  - causal_graphs
  evidence_ids:
  - primary
  - search
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF01986.yaml
    role: Maintained scientific overlay.
  previous_occurrences:
  - repository: CultureBotAI/DUFMech
    review_id: 20261016T095834Z-pr280-adversarial-review
    finding_id: experimental-discrimination
- finding_id: primary-and-member-coverage
  issue_key: pf01986-primary-and-member-coverage
  title: Complete original-source review and additional member mappings
  description: Aravind 1999 (PMC148307) is not open access; Europe PMC REST full text
    returned HTTP 500. New data for the open discussion is that GI 45358100 resolves
    to NP_987657.1 with locus_tag MMP0537, not the MMP0538 printed in the paper. It
    has a 356-aa Nth plus COG1833 architecture. Pairing still unresolved; no pre-publication
    edit is required.
  category: completeness
  severity: minor
  status: open
  certainty: confirmed
  target_ids:
  - PF01986
  field_paths:
  - discussions
  evidence_ids:
  - ncbi
  - search
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF01986.yaml
    role: Maintained scientific overlay.
  previous_occurrences:
  - repository: CultureBotAI/DUFMech
    review_id: 20261016T095834Z-pr280-adversarial-review
    finding_id: primary-and-member-coverage
- finding_id: uniprot-entry-version-drift
  issue_key: pf01986-uniprot-entry-version-drift
  title: family_mapping pins UniProt entry 133; current entry is 134
  description: Q58030 is now entry version 134, annotation updated 2026-11-04. Sequence
    version 2 and the sequence hashes are unchanged, so the mapping still denotes
    the same protein. Optional refresh of the wording.
  category: provenance
  severity: informational
  status: open
  certainty: confirmed
  target_ids:
  - PF01986
  field_paths:
  - causal_graphs.family_mapping
  evidence_ids:
  - uniprot
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF01986.yaml
    role: Maintained scientific overlay.
- finding_id: snippet-anchor-coverage
  issue_key: pf01986-snippet-anchor-coverage
  title: Quotation anchors do not by themselves carry each edge's object or subject
  description: The H1 anchor omits the words that the functions are used to cleave
    DNA on both sides of the damage. The H2 anchor omits that an exonuclease performs
    the action. The relation is only recoverable from the source. The source is CC
    BY, so a longer exact quotation is possible. Wording/provenance observation; not
    required before publication.
  category: evidence
  severity: minor
  status: open
  certainty: confirmed
  target_ids:
  - PF01986
  field_paths:
  - causal_graphs.edges.evidence.snippet
  evidence_ids:
  - primary
  - cache
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF01986.yaml
    role: Maintained scientific overlay.
- finding_id: publisher-locator-only
  issue_key: pf01986-publisher-locator-only
  title: Edge source_url points only to the publisher page
  description: The open-access PMC1564403 / PMID 16646971 copy contains the same text.
    The PDF page/column locator and PDF sha256 could not be verified without publisher
    access. Adding the PMC locator would ease independent rechecks.
  category: provenance
  severity: informational
  status: open
  certainty: confirmed
  target_ids:
  - PF01986
  field_paths:
  - causal_graphs.edges.evidence.source_url
  evidence_ids:
  - primary
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF01986.yaml
    role: Maintained scientific overlay.
- finding_id: duf-to-cog-bridge
  issue_key: pf01986-duf-to-cog-bridge
  title: Source never names DUF123 or PF01986
  description: The COG1833 GIY-YIG to PF01986 correspondence is curator inference
    through the Q58030 annotations. It is acceptable because the graphs ground on
    the whole fusion, but the projection should not be read as a DUF123-specific claim.
  category: scope
  severity: informational
  status: open
  certainty: confirmed
  target_ids:
  - PF01986
  field_paths:
  - causal_graphs.family_mapping
  evidence_ids:
  - primary
  - uniprot
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF01986.yaml
    role: Maintained scientific overlay.
actions:
- action_id: research-followups
  description: Continue the two open research gaps with primary evidence; optional
    wording refreshes for entry version, PMC locator and longer anchors.
  finding_ids:
  - experimental-discrimination
  - primary-and-member-coverage
  - uniprot-entry-version-drift
  - snippet-anchor-coverage
  - publisher-locator-only
  target_ids:
  - PF01986
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF01986.yaml
    role: Maintained scientific overlay.
  acceptance_checks:
  - Authenticate the MMP0537 versus MMP0538 pairing against current genome annotation.
  - Inspect Aravind 1999 full text through a permitted route.
  - Any snippet change keeps an exact match and a recomputed cache hash.
limitations:
- LLM agent review, independent of the author but not human expert approval.
- Pfam match 233-343, ENA AAB98606.1 translation identity, the 3BDV/PF06821 exclusion
  and the publisher PDF hash, page and column were not independently re-verified.
- GitHub issues 277, 278 and 279 were not consulted, by instruction.
- Native QC, schema and site-pin suites were not run; scientific scope only.
- The Europe PMC search is bounded keyword coverage, not a literature census.
- Time-boxed to about 25 minutes.
related_reviews:
- repository: CultureBotAI/DUFMech
  review_id: 20261016T095834Z-pr280-adversarial-review
  relationship: Independent re-review of the same two hypotheses; reuses its open
    research finding keys.
```
