# PF14717 D5EK51 primary-source canary review

- Review: 20261129T071441Z-pf14717-d5ek51-canary
- Repository: CultureBotAI/DUFMech
- Started UTC: 2026-11-29T06:59:00Z
- Finished UTC: 2026-11-29T07:14:41Z
- Reviewer: Codex (self_review)
- Completion: partial
- Verdict: pass_with_limitations
- Scientific review: true

## Summary

The two member-specific assertions are supported by inspected primary experiments and exact family/construct mappings. Retain IN_PROGRESS; broader family and physiological conclusions are not established.

## Scope And Provenance

Evidence, identity, construct scope, quotation integrity and limits of the two new D5EK51 assertions.

Selection: Explicit PF14717 canary target selected from dated DUF literature searches.
Coverage: full; 1 reviewed / 1 in the declared population.
Source: working_tree at Git base a030cca0dae2771e961ae12474c24c47a32b1363.
Working-tree hashes do not imply those bytes were committed.

| Target | Path / selector | Kind | Label |
| --- | --- | --- | --- |
| PF14717 | data/families/PF14717.yaml | generated | PF14717 |

## Validation

| Check | Status | Required | Targets | Result |
| --- | --- | --- | --- | --- |
| Native projection generation and schema validation | passed | True | PF14717 | Both dry-run and apply returned zero; 8296 schema-valid records and two generated files changed. |
| Full publication QC | unavailable | True | PF14717 | Full post-change QC and remote CI have not yet run. Initial baseline QC failed only on the wrong CLAW runtime; corrected pinned-runtime contract tests passed 11 tests. |

## Scientific And Domain Assessments

### Pfam identity and exact tested member

identity: supported. Targets: PF14717.

PF14717 remains the frozen DUF4465 identity; curation is confined to D5EK51 and does not rewrite imported labels.

### Recombinant cobalamin binding

evidence: supported. Targets: PF14717.

Apo/complemented preparations and crystal ligand density support binding by the tested construct; no quantitative affinity or transport endpoint is asserted.

### Experimental structure versus prediction

evidence: supported. Targets: PF14717.

Diffraction-refined structure supports the augmented beta-jellyroll fold. AlphaFold molecular replacement is correctly distinguished from standalone prediction.

### Family versus protein and assay scope

scope: supported. Targets: PF14717.

Limits preserve whole construct versus HMM interval, native biology versus purified assays, and BtuJ-related results versus D5EK51.

### Quotation, history and native projection

provenance: supported. Targets: PF14717.

The 19-word licensed extract is hash-bound, CREATE history is actual, and only native generation changed the projection.

### Untested family members and physiological transfer

completeness: unknown. Targets: PF14717.

Untested members, native localization, transport, indispensability of individual residues and direct D5EK51 affinity remain unresolved and explicitly outside the assertions.

## Findings

No findings recorded within this review's declared scope.

## Recommended Actions And Acceptance Checks

## Category Boundaries


## Evidence

| Evidence | Reference / locator | Support | Observation |
| --- | --- | --- | --- |
| clarke-2026 | https://doi.org/10.1002/2211-5463.70231; Methods; Results; Figures 2 and 3; publisher PDF pages 1541-1543 | supports | Inspected full article text and visually inspected Figure 2 spectra/chromatography and Figure 3 fold, ligand density and binding pocket. Supports binding and experimental structure of the recombinant D5EK51 construct. The affinity inference is excluded because units conflict. |
| family-identity | https://www.ebi.ac.uk/interpro/api/protein/uniprot/D5EK51/entry/pfam/PF14717/; Entry and entry_protein_locations | supports | Current PF14717/IPR027828 identity and D5EK51 Pfam interval 75-238 agree with the scoped overlay. |
| construct | https://www.ebi.ac.uk/pdbe/api/mappings/uniprot/9hmu; 9hmu.UniProt.D5EK51.mappings | supports | PDB construct maps to UniProt residues 15-243 with identity 0.95; reference full length is 265 residues. The overlay explicitly avoids calling it an exact native full-length sequence. |
| native-generation | data/families/PF14717.yaml; Native records preview and apply; retained source hashes | supports | Native generation validated 8296 records and changed exactly the target projection and ownership manifest. Staged FamilyCuration schema and quotation hash checks passed. |
| broader-literature | https://doi.org/10.1042/bcj20253340; Results: binding kinetics, structures and vesicle growth rescue | supports | Related BtuJ1/BtuJ2 evidence was inspected as context and routed as leads. Their vesicle and growth phenotypes were not transferred to D5EK51. |
| duf-projection-pf14717 | data/families/PF14717.yaml; dufmech-reviewed-projection-v1 | context_only | Byte-exact projection retained at save for digest verification, not scientific assessment. |

## Limits And Additional Notes

- Self-review only; independent review remains for the receiving maintainer.
- CBORG tools returned HTTP 403 off VPN; public APIs and direct publisher TDM supplied evidence.
- The article concentration units are inconsistent; no D5EK51 affinity bound is adopted.
- Figure 2 plotted peaks and caption labels differ; no exact peak wavelength is asserted.
- The article and current PDB refinement residuals differ; no R-work or R-free value is asserted.
- Supplementary assays for the other homologs were not adopted. No family-wide physiological claim or causally essential residue is inferred.
- Local full QC and CI remain publication gates outside this scoped scientific observation.

## Complete Structured Record

The sibling review.yaml is authoritative.

```yaml
schema_version: 1.0.0
review_id: 20261129T071441Z-pf14717-d5ek51-canary
kind: record
repository: CultureBotAI/DUFMech
title: PF14717 D5EK51 primary-source canary review
started_at: '2026-11-29T06:59:00Z'
finished_at: '2026-11-29T07:14:41Z'
reviewer:
  identity: Codex
  kind: agent
  model: GPT-6
  independence: self_review
  independence_basis: The same agent researched and authored the overlay; this is
    not independent adversarial or human review.
skill: .claude/skills/review-yaml-record/SKILL.md
completion: partial
verdict: pass_with_limitations
native_verdict: NEEDS_FOLLOWUP
scientific_review: true
summary: The two member-specific assertions are supported by inspected primary experiments
  and exact family/construct mappings. Retain IN_PROGRESS; broader family and physiological
  conclusions are not established.
source:
  git_revision: a030cca0dae2771e961ae12474c24c47a32b1363
  inputs:
  - path: curation/families/PF14717.yaml
    role: context
    sha256: 5b5472a5ba12cd4fd6f1e811c6ee15f35a34946250c950f5d2af1720b1ece286
  - path: data/families/PF14717.yaml
    role: target
    sha256: 2c5413d969de3283f374bd1d1bc05e0bcb504d45d41a44566e0a58fd24e75ab2
  - path: data/worklists/interpro-pfam-duf-2026-10-10.json
    role: context
    sha256: 17fb625876c9326ed284263a47bcd84e0d7844a31c040dc06cd2260c36f1c383
  - path: data/worklists/interpro-pfam-duf-2026-10-10.manifest.json
    role: context
    sha256: 31c07ffb6a169c851ea0e6e9dd527a10c04028eafeb29187bd62dc2ae848696e
  - path: data/worklists/interpro-pfam-duf-2026-10-10.tsv
    role: context
    sha256: be023c8dd9d8d3864926b5032d6f7e87a884b1a567391696822dbbecc692dae7
  - path: evidence/PF14717/clarke-2026-d5ek51.txt
    sha256: 1579720df3b4fb92cc4a9a1e9becfffff021f4770601fc28b4d3db9d18c42248
    role: primary-source minimal quotation extract
  snapshot_id: interpro-pfam-duf-2026-10-10
  state: working_tree
targets:
- kind: generated
  label: PF14717
  owner_paths:
  - path: curation/families/PF14717.yaml
    repository: CultureBotAI/DUFMech
    role: Maintained scientific overlay; create only with authorized curation.
  - path: src/dufmech/records.py
    repository: CultureBotAI/DUFMech
    role: Projection generator; frozen snapshot identity is not hand-edited.
  path: data/families/PF14717.yaml
  record_class: FamilyRecord
  semantic_digest:
    algorithm: dufmech-record-content-v1
    description: Canonical JSON SHA-256 of effective FamilyRecord excluding only curation_status,
      review_id and curation_events.
    sha256: d22fbd1297fc6e70696c412a9f83e55ef26f966ce6817c80852535cb669e773d
  target_id: PF14717
scope:
  description: Evidence, identity, construct scope, quotation integrity and limits
    of the two new D5EK51 assertions.
  selection: Explicit PF14717 canary target selected from dated DUF literature searches.
  coverage: full
  population_size: 1
  reviewed_target_ids:
  - PF14717
checks:
- check_id: native-records
  name: Native projection generation and schema validation
  required: true
  status: passed
  summary: Both dry-run and apply returned zero; 8296 schema-valid records and two
    generated files changed.
  command: python -m dufmech.records; python -m dufmech.records --apply
  exit_code: 0
  target_ids:
  - PF14717
  evidence_ids:
  - native-generation
- check_id: full-qc
  name: Full publication QC
  required: true
  status: unavailable
  summary: Full post-change QC and remote CI have not yet run. Initial baseline QC
    failed only on the wrong CLAW runtime; corrected pinned-runtime contract tests
    passed 11 tests.
  target_ids:
  - PF14717
  scope_note: Publication gating remains separate; this review does not certify those
    checks.
evidence:
- evidence_id: clarke-2026
  kind: primary_source
  reference: https://doi.org/10.1002/2211-5463.70231
  locator: Methods; Results; Figures 2 and 3; publisher PDF pages 1541-1543
  accessed_at: '2026-11-29T07:14:41Z'
  support: supports
  summary: Inspected full article text and visually inspected Figure 2 spectra/chromatography
    and Figure 3 fold, ligand density and binding pocket. Supports binding and experimental
    structure of the recombinant D5EK51 construct. The affinity inference is excluded
    because units conflict.
- evidence_id: family-identity
  kind: database
  reference: https://www.ebi.ac.uk/interpro/api/protein/uniprot/D5EK51/entry/pfam/PF14717/
  locator: Entry and entry_protein_locations
  accessed_at: '2026-11-29T07:14:41Z'
  support: supports
  summary: Current PF14717/IPR027828 identity and D5EK51 Pfam interval 75-238 agree
    with the scoped overlay.
- evidence_id: construct
  kind: database
  reference: https://www.ebi.ac.uk/pdbe/api/mappings/uniprot/9hmu
  locator: 9hmu.UniProt.D5EK51.mappings
  accessed_at: '2026-11-29T07:14:41Z'
  support: supports
  summary: PDB construct maps to UniProt residues 15-243 with identity 0.95; reference
    full length is 265 residues. The overlay explicitly avoids calling it an exact
    native full-length sequence.
- evidence_id: native-generation
  kind: validation
  reference: data/families/PF14717.yaml
  locator: Native records preview and apply; retained source hashes
  accessed_at: '2026-11-29T07:14:41Z'
  support: supports
  summary: Native generation validated 8296 records and changed exactly the target
    projection and ownership manifest. Staged FamilyCuration schema and quotation
    hash checks passed.
- evidence_id: broader-literature
  kind: primary_source
  reference: https://doi.org/10.1042/bcj20253340
  locator: 'Results: binding kinetics, structures and vesicle growth rescue'
  accessed_at: '2026-11-29T07:14:41Z'
  support: supports
  summary: Related BtuJ1/BtuJ2 evidence was inspected as context and routed as leads.
    Their vesicle and growth phenotypes were not transferred to D5EK51.
- evidence_id: duf-projection-pf14717
  kind: record_content
  reference: data/families/PF14717.yaml
  locator: dufmech-reviewed-projection-v1
  accessed_at: '2026-11-29T07:14:41Z'
  support: context_only
  snapshot_sha256: 2c5413d969de3283f374bd1d1bc05e0bcb504d45d41a44566e0a58fd24e75ab2
  quote: "id: Pfam:PF14717\npfam_id: PF14717\nname: Domain of unknown function (DUF4465)\n\
    short_name: DUF4465\nseed_status: UNKNOWN_CANDIDATE\ncharacterization_status:\
    \ UNSCORED\ncuration_status: IN_PROGRESS\nsource_url: https://www.ebi.ac.uk/interpro/api/entry/pfam/PF14717\n\
    counters:\n  proteins: 400\n  matches: 451\n  proteomes: 323\n  taxa: 608\n  structures:\
    \ 7\n  alphafold_models: 262\n  domain_architectures: 26\nprovenance:\n  snapshot_id:\
    \ interpro-pfam-duf-2026-10-10\n  path: data/worklists/interpro-pfam-duf-2026-10-10.json\n\
    \  sha256: 17fb625876c9326ed284263a47bcd84e0d7844a31c040dc06cd2260c36f1c383\n\
    \  generated_at: '2026-10-10T07:44:21.614711Z'\n  source_url: https://www.ebi.ac.uk/interpro/api/entry/pfam/\n\
    interpro_id: InterPro:IPR027828\ndescription: A large family of uncharacterized\
    \ proteins mostly from human gut bacteroides, but also some\n  environmental and\
    \ water bacteria (Planctomycetes) as well as metagenomic samples Most proteins\
    \ from\n  this family are secreted or located on the outer surface and may participate\
    \ in cell-cell interactions\n  or cell-nutrient interactions This function is\
    \ supported by a solved structure of a Bacteroides ovatus\n  homolog, which adapts\
    \ a galactose binding (jelly-roll) beta barrel structure\ncuration_history: history/records/PF14717\n\
    assertions:\n- assertion_id: d5ek51-recombinant-cobalamin-binding\n  statement:\
    \ The recombinant soluble D5EK51 construct from Coraliomargarita akajimensis binds\
    \ cobalamin,\n    supported by comparisons of preparations with and without cyanocobalamin\
    \ and by ligand density in\n    its experimental crystal structure.\n  evidence_kind:\
    \ EXPERIMENTAL\n  scope: Tested D5EK51 soluble construct, not all PF14717 members\
    \ or an isolated Pfam HMM segment. Current\n    UniProtKB:D5EK51 sequence version\
    \ 1 has 265 residues; InterPro maps PF14717 to residues 75-238. PDBe\n    maps\
    \ PDB:9HMU chains A-C to UniProt residues 15-243 with reported identity 0.95,\
    \ so the deposited\n    construct is not treated as an exact full-length native\
    \ sequence. No native localization, transport,\n    growth advantage, residue\
    \ causality or quantitative affinity is asserted for D5EK51 here.\n  evidence:\n\
    \  - reference: PMID:41846281\n    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC13398666/\n\
    \    snippet: Cobalamin is well‐resolved within each D5EK51 molecule of the asymmetric\
    \ unit\n    explanation: 'Results and Figure 2 compare soluble protein preparations\
    \ with and without cyanocobalamin\n      using size-exclusion chromatography and\
    \ absorbance spectra. Figure 3C independently shows bound\n      ligand density\
    \ in the same study. Methods use signal-peptide-truncated, affinity-tagged recombinant\n\
    \      proteins. This supports binding by the tested construct, not family-wide\
    \ physiological function.\n      The paper''s concentration-based affinity estimate\
    \ is excluded: its stated 20 mg/mL and 0.7 micromolar\n      concentrations are\
    \ dimensionally inconsistent for an approximately 27 kDa protein, and no direct\n\
    \      equilibrium dissociation measurement for D5EK51 is established here.'\n\
    \    cache_path: evidence/PF14717/clarke-2026-d5ek51.txt\n    cache_sha256: 1579720df3b4fb92cc4a9a1e9becfffff021f4770601fc28b4d3db9d18c42248\n\
    - assertion_id: d5ek51-experimental-augmented-jellyroll\n  statement: The cobalamin-bound\
    \ D5EK51 construct has an augmented beta-jellyroll fold in the experimental\n\
    \    X-ray structure deposited as PDB:9HMU at 1.85 angstrom resolution.\n  evidence_kind:\
    \ EXPERIMENTAL\n  scope: The D5EK51 construct in PDB:9HMU only. The AlphaFold\
    \ model used for molecular replacement is\n    a starting model; diffraction and\
    \ refined ligand density provide the experimental evidence. Neither\n    structural\
    \ similarity nor sequence conservation establishes an identical function for every\
    \ DUF4465\n    member. The structure does not by itself show transport across\
    \ a membrane or identify indispensable\n    ligand-contact residues.\n  evidence:\n\
    \  - reference: PMID:41846281\n    source_url: https://pmc.ncbi.nlm.nih.gov/articles/PMC13398666/\n\
    \    snippet: The D5EK51 protein adopts an augmented β‐jellyroll fold.\n    explanation:\
    \ Results, structure determination and Figure 3A-D; accession and experimental\
    \ method also\n      checked against the RCSB 9HMU entry and PDBe summary. Current\
    \ PDB residuals differ from those printed\n      in the article; no R-work or\
    \ R-free value is asserted. This is member-specific structural evidence.\n   \
    \ cache_path: evidence/PF14717/clarke-2026-d5ek51.txt\n    cache_sha256: 1579720df3b4fb92cc4a9a1e9becfffff021f4770601fc28b4d3db9d18c42248\n\
    curation_events:\n- timestamp: '2026-11-29T07:11:31Z'\n  curator: Codex\n  action:\
    \ CREATE\n  outcome: changed\n  summary: Add scoped D5EK51 cobalamin-binding and\
    \ structural evidence for PF14717\n  history_record: history/records/PF14717/2026-11-29T071131Z-codex-b657a5.yaml\n\
    \  event_index: 0\n  llm_assisted: true\n"
  summary: Byte-exact projection retained at save for digest verification, not scientific
    assessment.
assessments:
- assessment_id: identity
  area: identity
  topic: Pfam identity and exact tested member
  outcome: supported
  summary: PF14717 remains the frozen DUF4465 identity; curation is confined to D5EK51
    and does not rewrite imported labels.
  target_ids:
  - PF14717
  evidence_ids:
  - family-identity
  - construct
- assessment_id: binding
  area: evidence
  topic: Recombinant cobalamin binding
  outcome: supported
  summary: Apo/complemented preparations and crystal ligand density support binding
    by the tested construct; no quantitative affinity or transport endpoint is asserted.
  target_ids:
  - PF14717
  evidence_ids:
  - clarke-2026
- assessment_id: structure
  area: evidence
  topic: Experimental structure versus prediction
  outcome: supported
  summary: Diffraction-refined structure supports the augmented beta-jellyroll fold.
    AlphaFold molecular replacement is correctly distinguished from standalone prediction.
  target_ids:
  - PF14717
  evidence_ids:
  - clarke-2026
  - construct
- assessment_id: scope
  area: scope
  topic: Family versus protein and assay scope
  outcome: supported
  summary: Limits preserve whole construct versus HMM interval, native biology versus
    purified assays, and BtuJ-related results versus D5EK51.
  target_ids:
  - PF14717
  evidence_ids:
  - construct
  - broader-literature
- assessment_id: provenance
  area: provenance
  topic: Quotation, history and native projection
  outcome: supported
  summary: The 19-word licensed extract is hash-bound, CREATE history is actual, and
    only native generation changed the projection.
  target_ids:
  - PF14717
  evidence_ids:
  - native-generation
- assessment_id: remaining-scope
  area: completeness
  topic: Untested family members and physiological transfer
  outcome: unknown
  summary: Untested members, native localization, transport, indispensability of individual
    residues and direct D5EK51 affinity remain unresolved and explicitly outside the
    assertions.
  target_ids:
  - PF14717
  evidence_ids:
  - clarke-2026
  - broader-literature
findings: []
actions: []
limitations:
- Self-review only; independent review remains for the receiving maintainer.
- CBORG tools returned HTTP 403 off VPN; public APIs and direct publisher TDM supplied
  evidence.
- The article concentration units are inconsistent; no D5EK51 affinity bound is adopted.
- Figure 2 plotted peaks and caption labels differ; no exact peak wavelength is asserted.
- The article and current PDB refinement residuals differ; no R-work or R-free value
  is asserted.
- Supplementary assays for the other homologs were not adopted. No family-wide physiological
  claim or causally essential residue is inferred.
- Local full QC and CI remain publication gates outside this scoped scientific observation.
links:
- https://www.rcsb.org/structure/9HMU
- https://pmc.ncbi.nlm.nih.gov/articles/PMC13398666/
```
