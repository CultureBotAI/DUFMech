# PF16315 (DUF4955) independent adversarial pre-publication record review

- Review: 20261201T053530Z-pf16315-independent-publication-review
- Repository: CultureBotAI/DUFMech
- Started UTC: 2026-12-01T05:09:55Z
- Finished UTC: 2026-12-01T05:35:30Z
- Reviewer: Claude Opus 5.5 subagent (claude-opus-5-5) (independent)
- Completion: partial
- Verdict: needs_curation
- Scientific review: true

## Summary

One whole-protein mechanistic graph for BtCDH (UniProtKB:Q8A2H7, BT_3328) with three DIRECT, OBSERVED edges and two OPEN discussions was reviewed against its retained extracts and the re-fetched primary sources. Identity and grounding are exact: UniProt confirms 868 residues, locus BT_3328, NCBITaxon:226186, signal 1-18, chain 19-868, lipidated Cys19, PF16378 at 25-199, PF16315 at 716-867, a CAZy PL29 cross-reference, and for BT_3329 (UniProtKB:Q8A2H6, 645 residues) PF16378 at 25-207 with no PF16315. All three evidence-cache SHA-256 values equal the files on disk. All eight retained PMID 32005816 quotations occur verbatim in the Europe PMC full text. For PMID 30262663 the publisher blocks the full-text XML endpoint, so byte-level checking of its body was impossible; a calibrated Europe PMC indexed-phrase search nevertheless returned exactly one hit for each retained body quotation, with one difference, the article reading BtCDHL and BtCDHH where the extract writes BtCDH L and BtCDH H. Two major findings require an overlay edit before publication: the whole-open-reading-frame deletion edge is labelled DIRECT inside a MECHANISTIC graph although it is an uncomplemented whole-cell phenotype of a protein that the same sources place in a three-protein surface complex, and the PF16378 discussion asserts a glycan-binding or surface-assembly reading while omitting the cited source's own non-homologous spacer or BACON-equivalent proposal and equating a reported region of about 300 residues with a Pfam interval of about 175. Three minor and two informational findings cover a dermatan-sulfate wording that attributes a reproduction failure the source does not state, hyaluronan-only product sizes generalised to glycosaminoglycans, unverifiable 2018 quotations plus mechanism details with no retained quotation, paraphrased cache section labels, and omitted deletion-phenotype details. The record remains IN_PROGRESS and is not promoted; schema and projection success were treated as artifact facts, not scientific support.

## Scope And Provenance

Adversarial scientific review of the exact restored PF16315 contribution before publication: the single causal graph with its scope, context, family mapping and limitations, all three edges with their directness, support, mechanism prose and quotations, both OPEN discussions, the three retained evidence extracts with their cache hashes, and identity grounding for Q8A2H7 and Q8A2H6. Verification used the re-fetched primary sources, not the curator's reasoning.

Selection: Single record named by GitHub issue 465 as the restored PF16315 (DUF4955) contribution from closed pull request 385, restored byte-for-byte from retained source 8048d2908d2d8f61154acb4448c2047c63991b64 with natively regenerated projections. No prior scientific review of this contribution exists.
Coverage: partial; 1 reviewed / 1 in the declared population.
Source: working_tree at Git base a030cca0dae2771e961ae12474c24c47a32b1363.
Working-tree hashes do not imply those bytes were committed.

| Target | Path / selector | Kind | Label |
| --- | --- | --- | --- |
| PF16315 | data/families/PF16315.yaml | generated | PF16315 |

## Validation

| Check | Status | Required | Targets | Result |
| --- | --- | --- | --- | --- |
| Native record inspection | passed | True | PF16315 | Returned context, record content, rubric headings and the structured source and target fields copied into this document, including the dufmech-record-content-v1 semantic digest 9f9d0e39 and the frozen worklist manifest verification. |
| Projection regeneration and schema check | passed | True | PF16315 | Reported 8296 schema-valid records and zero generated files differing, so the restored overlay projects deterministically. This is an artifact fact only and does not support any scientific claim in the record. |
| Evidence cache SHA-256 verification | passed | True | PF16315 | Computed 749f6126e1872b9d74925481139be0612f01a7bb0b178e518ab60d9849bb1b42, fba6312dd4a63ae05f3f11a55cb264540f99fae9b4a7b22d2e33f75340f42a31 and 108683327ecd9bf041a85d31e35a7ff5ee7213fc1a03d83c0466eea9b4317ff6, equal to every cache_sha256 value used by the three edges and the two discussions. |
| Europe PMC full text retrieval for PMID 32005816 | passed | True | PF16315 | HTTP 200; complete JATS full text retrieved for independent quotation checking. |
| Verbatim quotation check against PMID 32005816 full text | passed | True | PF16315 | All eight quotations retained in the 2020 extract were found verbatim after whitespace normalisation and markup stripping, each inside a titled section, with 400 characters of surrounding context inspected for scope. |
| Europe PMC full text retrieval for PMID 30262663 | unavailable | True | PF16315 | The transfer succeeded but the service returned HTTP 500 with an Internal Server Error body on three separate attempts, so no byte-level body copy was obtained. The core record reports inEPMC Y with isOpenAccess N, which is consistent with an indexed article whose XML the publisher withholds. Byte-verbatim checking of the 2018 body quotations could not run; indexed-phrase checking was substituted and is recorded as a separate check. |
| NCBI efetch fallback for PMC6240882 | unavailable | False | PF16315 | HTTP 200 returned 10840 bytes of front matter only, carrying the comment that the publisher of this article does not allow downloading of the full text in XML form. No Results, Discussion or Experimental procedures text was obtained. |
| Europe PMC annotation coverage for PMC6240882 | passed | False | PF16315 | HTTP 200 with 199 annotations, of which 38 carry an abstract section label, 7 a title label and 154 no section label at all. Because the unlabelled majority cannot be placed, this check establishes only that the annotation route does not provide reliable body-text locators; it does not show that body text is absent from Europe PMC. |
| Calibrated Europe PMC indexed-phrase check for PMID 30262663 body quotations | passed | True | PF16315 | Calibration on PMC6994673, whose XML is held locally, returned hitCount 1 for a body-only sentence and 0 for the same sentence with one word changed; a mutated control phrase for PMC6240882 also returned 0. Against PMC6240882 the whole-cell smear, knockout-strain, Discussion, growth, cloning, DUF4955-position and immunofluorescence quotations each returned exactly 1. The proteinase K quotation returned 0 as written and 1 as the article reads it, showing degradation of BtCDHL and BtCDHH in PK-treated but not control cells, so the extract's spacing of the flattened subscripts is the only difference. The probes complement*, limit product, longer digestion and prolonged incubation returned 0, while periplasmic and as end products returned 1. |
| UniProt identity and feature verification | passed | True | PF16315 | Both HTTP 200. Q8A2H7 and Q8A2H6 features, lengths, loci, taxon, lipidation sites, Pfam intervals and the CAZy PL29 cross-reference match every identity claim in the overlay and the identity extract, including sequence MD5 FF2AB748A899DBE1DC19E9EBFAB16827 and residue 19 being cysteine. |
| Bounded Europe PMC scan for further PL29 characterisation | passed | False | PF16315 | HTTP 200, 32 hits, first 25 titles scanned. No further assayed PF16315 or PL29 member was identified; the closest candidate, PMID 41645592 (2026), reassesses Bacteroides hyaluronan catabolism around PL8, GH88 and BT4410 or BT4411 and does not report a PL29 assay. This bounds, but does not prove, the one-assayed-member claim. |
| Structured review validation after save | passed | True | PF16315 | Run after the native saver published this bundle; validates the saved YAML and Markdown pair, including hidden and ignored bundles. Recorded as the gate on the review artifact, not on the record's science. |

## Scientific And Domain Assessments

### Exact protein, locus, taxon, Pfam intervals and lipidation

identity: supported. Targets: PF16315.

Every identity statement in the overlay, the identity extract and both discussions was independently reproduced from UniProt: Q8A2H7 equals BT_3328 of B. thetaiotaomicron VPI-5482 at NCBITaxon:226186, 868 residues, PF16315 at 716-867, PF16378 at 25-199, residues 200-715 unassigned, signal 1-18, mature chain 19-868, lipidated Cys19, and Q8A2H6 equals BT_3329 with PF16378 at 25-207 and no PF16315. The projection's counters match the figures quoted in the limitations and notes.

### Retention of the mature-protein versus domain distinction

scope: supported. Targets: PF16315.

The distinction issue 465 asks to retain is retained correctly and in several places: the graph scope names the construct lacking the lipoprotein signal and calls BtCDH one tested protein rather than a family-wide property; family_mapping states the coordinate limit and that no truncation, domain-deletion or active-site variant exists; edge 1's mechanism repeats that the result does not localise the chemistry to DUF4955; and the limitations say nothing here assigns the chemistry to the DUF4955 domain. No edge attributes chemistry to the 716-867 interval, and the identity evidence item is explicitly marked as carrying no causal weight.

### Lyase product edge for the purified mature protein

graph: concern. Targets: PF16315.

DIRECT and OBSERVED are appropriate for a purified-enzyme product measurement, and the beta-elimination reading follows from unsaturated products rather than from the 235 nm readout alone. Two scope details overreach the retained quotations: the product-size range di- to octasaccharide and the limit-product statement come from hyaluronan only, while the node label and mechanism generalise them to glycosaminoglycan products including chondroitin sulfate, for which no retained quotation reports product sizes; and the longer-digestion invariance asserted in the mechanism is supported by no retained quotation. The deliberate exclusion of dermatan sulfate from the node label is the conservative and correct choice given the inter-study disagreement.

### Directness of two whole-cell edges inside a MECHANISTIC graph

graph: concern. Targets: PF16315.

Both the surface-exposure edge and the deletion edge are whole-cell results labelled DIRECT inside a MECHANISTIC graph. The deletion edge removes an entire open reading frame, is read out as a product smear on a gel, has no complementation and no catalytically inactive variant, and concerns a protein that the 2020 source places in a verified in vivo surface complex with BT3329 and BT3330, so partner-dependent or assembly-dependent contributions are not excluded. Documented practice in this repository records whole-gene deletion effects as PHENOTYPIC and INDIRECT. The partial, contributory nature of the phenotype is otherwise handled well: the mechanism says reduced and not abolished and the authors' own other-enzymes caveat is retained as a second quotation.

### Substrate and cleavage-mode disagreements between the two studies

consistency: concern. Targets: PF16315.

Both disagreements issue 465 asks to retain are present and visible in the limitations, and the 2020 quotation that carries the substrate disagreement is retained on the edge itself rather than hidden in prose, which is the right place for it. One wording defect remains: the limitations say the second study was unable to reproduce the first on dermatan sulfate, whereas the source says only that its result differs from previous data and states no reproduction attempt. The cleavage-mode disagreement is represented faithfully, endo-acting from 2018 hyaluronan end products against reducing-end cleavage from 2020 labelled oligosaccharides, and edge 1 correctly declines to assert either mode.

### Accuracy and openness of the two discussions

evidence: concern. Targets: PF16315.

Both discussions are correctly OPEN, correctly typed KNOWLEDGE_GAP and INTERPRETATION, and correctly kept out of the edge set. The first is accurate in every checkable particular, states the three reasonable readings without preferring one, and names the experiment that would settle it. The second rests on a verified architectural premise but asserts that a glycan-binding or surface-assembly role is the better reading of PF16378 while omitting the cited source's own proposal that the shared region is a non-homologous spacer equivalent to a BACON domain, and it treats the reported region of about 300 residues as the same overlap as a Pfam interval of about 175 to 183 residues.

### Quotation integrity, cache hashes and licence claims

provenance: concern. Targets: PF16315.

All three cache hashes are exact, both licence claims are confirmed as cc by in the Europe PMC core records, and all identifiers match. Every verifiable quotation is verbatim. Two provenance weaknesses remain: four of five 2018 quotations cannot be verified through any permitted route because the publisher blocks full-text XML and the article is not in Europe PMC, and the 2020 extract labels quotations with descriptive section names that are not the article's actual headings. The third evidence item on edge 1 is a composed identity line rather than an API response fragment, which is acceptable as a database locator but is not a source quotation.

### Projection determinism and status discipline

schema: supported. Targets: PF16315.

Inspection and the records check pass with 8296 valid records and zero generated differences, the projection preserves the overlay content exactly, curation_status remains IN_PROGRESS, and the only history event is the original CREATE. No promotion to REVIEWED is implied or recommended by this review, and schema or continuous integration success was not treated as scientific support at any point.

## Findings

### deletion-edge-directness: Whole-open-reading-frame deletion edge is labelled DIRECT in a MECHANISTIC graph

major / open / confirmed; issue key: pf16315-whole-orf-deletion-edge-directness.

Edge btcdh-deletion-decreases-extracellular-degradation carries directness DIRECT and sits in a graph with scope_status MECHANISTIC, but its subject is deletion of the whole BT_3328 open reading frame and its readout is the product pattern of whole cells on a gel. There is no catalytically inactive point variant and no measurement of the protein's own activity in the mutant, and an indexed-phrase probe for complement* returns no hit anywhere in the 2018 article, so no complementation of the deletion is reported, while the 2020 source establishes verbatim that BT3328, BT3329 and BT3330 interact with each other at the bacterial cell surface in vivo, so loss of surface-complex assembly or of partner function is an unexcluded contributor to the reduced degradation. The same objection applies in weaker form to btcdh-surface-exposure-enables-extracellular-degradation, whose enables relation joins a localisation result to a whole-cell process and depends on the deletion comparison for its attribution. Documented practice in docs/causal-graphs.md records whole-gene deletion effects as PHENOTYPIC and INDIRECT, for instance in PF02410, PF01026 and PF01937, so the present labels overstate directness relative to the repository's own convention. Proposed remedy: set the deletion edge to INDIRECT (or UNRESOLVED) and either move it to a separate PHENOTYPIC graph or label the graph as mixed with per-edge support retained, and reconsider DIRECT on the surface-exposure edge on the same grounds.

### pf16378-spacer-reading-omitted: PF16378 discussion omits the source's spacer-domain reading and conflates region extents

major / open / confirmed; issue key: pf16315-pf16378-spacer-reading-and-region-extent.

Discussion duf4988-shared-with-non-catalytic-surface-binding-partner concludes that a glycan-binding or surface-assembly role is the better reading of PF16378. The cited source's own reading of the shared N-terminal region, verified verbatim in the Europe PMC full text, is different: it might constitute a spacer domain, not homologous but functionally equivalent to the BACON domain found at the N-terminal region of the surface-anchored GH5 in the xyloglucan locus, which would allow extracellular proteins to extend out of the capsular envelope or increase their mobility. The source proposes an extension or mobility module, not a glycan-binding one, and the discussion neither quotes nor mentions this. The discussion also treats the reported conserved region of about 300 residues as the same overlap as PF16378, but UniProt places PF16378 at 25-199 in Q8A2H7 and 25-207 in Q8A2H6, about 175 to 183 residues, so the Pfam interval is not coextensive with the reported region and the mapping is approximate rather than identical. Proposed remedy: add the spacer or BACON-equivalent proposal as the source's stated interpretation with its quotation, state the two region extents separately, and soften the better-reading claim to the weaker and defensible point that no catalytic role has been shown for PF16378 and that the family also occurs on a non-enzymatic surface glycan-binding protein. The discussion should remain OPEN.

### dermatan-reproduction-wording: Limitations attribute a failure to reproduce that the source does not state

minor / open / confirmed; issue key: pf16315-dermatan-sulfate-reproduction-wording.

The graph limitations say the two studies disagree on dermatan sulfate and that the second was unable to reproduce the first on this point. The 2020 article states only that the surface lyase showed its highest enzymatic activity and affinity against CS-A, then CS-C, then HA, and little activity on DS, differing from previous data. It reports no attempt to reproduce the earlier dermatan-sulfate result, and the string reproduc occurs in that article only inside the Creative Commons licence statement. Unable to reproduce implies a replication attempt that failed, which is a stronger and differently sourced claim than a differing measurement. Proposed remedy: restate as the second study reports little activity on dermatan sulfate, differing from the earlier report, and leave the disagreement unresolved as it already is.

### ha-product-range-generalised: Hyaluronan product sizes and limit-product status generalised to glycosaminoglycans

minor / open / confirmed; issue key: pf16315-product-size-range-generalised-from-hyaluronan.

Node unsaturated-gag-oligosaccharides is labelled Delta4,5-unsaturated glycosaminoglycan di- to octasaccharides and edge 1's mechanism says the enzyme converts chondroitin sulfate and hyaluronan into unsaturated oligosaccharides whose products range from a disaccharide to an octasaccharide and do not change on longer digestion. The only retained quotation reporting product identities and sizes is the 2018 hyaluronan series; no retained quotation reports chondroitin-sulfate product sizes, and the invariance on longer digestion appears in no retained quotation. The 2020 finding that the enzyme cleaves hyaluronan oligosaccharides only at a degree of polymerisation of at least 8, with at least eight subsites, and acts from the reducing end, also bears on how those small products should be read. Proposed remedy: scope the node label and mechanism to the hyaluronan products actually reported, or add a quotation covering chondroitin-sulfate products and the longer-digestion control.

### unverifiable-2018-quotations: 2018 body quotations verified only at phrase level, with one spacing difference and two unquoted mechanism details

minor / open / confirmed; issue key: pf16315-2018-body-quotations-unverifiable-and-uncited-mechanism-details.

PMID 30262663 is indexed in Europe PMC but its full text is not retrievable there (fullTextXML HTTP 500 on three attempts) and NCBI efetch returns front matter with the note that the publisher does not allow downloading of the full text in XML form, so no byte-level verification of the body was possible. A calibrated indexed-phrase search places all retained body quotations in the article, so the quotations are very probably accurate, but presence is weaker than verbatim verification: sentence boundaries, conditions and typography were not inspected. One difference is visible at phrase level: the article reads degradation of BtCDHL and BtCDHH in PK-treated but not control cells, whereas the extract and edge 2 write BtCDH L and BtCDH H, so the flattened subscripts are spaced in one extract while the 2020 extract closes the same construction up as BT3328PL29. Two mechanism claims also rest on no retained quotation: the periplasmic control enzyme that survives protease treatment in edge 2, and the invariance of products on longer digestion in edge 1, for which the phrases limit product, longer digestion and prolonged incubation return no hit in the article while as end products does. Proposed remedy: close up the subscript spacing or mark it as a flattening, add precise within-article locators, add a quotation covering the periplasmic control or drop that detail, restate the limit-product wording as the article's end products, and record the publisher access restriction in the extract header so later reviewers do not repeat the attempt.

### cache-section-labels: Evidence-cache section labels are paraphrases of the article's headings

informational / open / confirmed; issue key: pf16315-evidence-cache-section-labels-paraphrased.

The 2020 extract states that each quotation is labelled with its section, then uses the labels Results activity of the surface lyase, Results surface complex and Results genetic analyses and comparative growth. The article's actual headings are Extracellular glycan binding and degradation, Protein-protein interactions and Growth and bioinformatic analyses of gut Bacteroides species. All quotations are verbatim and do fall in those sections, so this does not affect any claim, but precise locators are easier to audit than descriptive labels. Separately, edge 1's third evidence item has a composed line as its snippet rather than an API response fragment; it is verbatim against the identity cache and is explicitly marked as identity grounding with no causal weight, so it is recorded here only for transparency. No corrective edit is required for either point.

### deletion-phenotype-details: Two retained deletion-phenotype details are absent from the limitations

informational / open / confirmed; issue key: pf16315-deletion-phenotype-detail-omissions.

The limitations say deleting the gene does not stop growth on any of these substrates in pure culture, which is accurate, but the 2018 extract also records a minor late-phase growth defect on chondroitin sulfate C, and the 2020 article records verbatim that bt3328 mutants showed increased bacterial numbers, compared with monocolonized mice, when colonised with other Bacteroidetes, Firmicutes and Actinobacteria. Both are retained in the caches but neither appears in the record. Including the minor CS-C defect would make the incomplete deletion effect that issue 465 asks to retain more precise, and the competition result is relevant context for any later physiological reading. Neither changes an existing claim.

## Recommended Actions And Acceptance Checks

### correct-directness-and-graph-typing

Through authorized native curation of the overlay, downgrade the whole-open-reading-frame deletion edge's directness, reconsider the surface-exposure edge on the same grounds, and make the graph's mixed mechanistic and phenotypic composition explicit; then append canonical history and regenerate the projection.

- The deletion edge is no longer DIRECT, or a complementation or inactive-variant result is cited that excludes partner and assembly contributions.
- The surface complex with BT3329 and BT3330 is named as an unexcluded contributor in the mechanism or limitations, with its verbatim quotation retained.
- Graph typing follows docs/causal-graphs.md for whole-gene deletion effects, with each edge's support label retained separately in a mixed graph.
- The projection is regenerated natively and curation_status remains IN_PROGRESS.

### repair-pf16378-discussion

Revise the PF16378 discussion to carry the source's own spacer or BACON-equivalent reading, to separate the reported region extent from the Pfam interval, and to weaken the functional preference to what the architecture actually supports, keeping the discussion OPEN.

- The spacer or BACON-equivalent proposal appears as the cited source's interpretation, with a verbatim quotation.
- The about-300-residue reported region and the 25-199 or 25-207 Pfam intervals are stated as different extents rather than the same overlap.
- No glycan-binding function is preferred for PF16378 without a binding assay, and the discussion status stays OPEN.

### tighten-wording-and-provenance

Correct the dermatan-sulfate reproduction wording, scope the product-size claims to the substrate actually measured, add locators and the missing quotations for the 2018 material, and optionally record the retained but unused deletion-phenotype details.

- The limitations describe a differing measurement rather than a failed reproduction.
- Product sizes and limit-product status are scoped to hyaluronan, or a chondroitin-sulfate product quotation is added.
- Each 2018 quotation carries a precise within-article locator and the publisher access restriction is recorded in the extract header.
- Mechanism prose cites a retained quotation for the periplasmic control and the longer-digestion invariance, or drops those details.

## Category Boundaries


## Evidence

| Evidence | Reference / locator | Support | Observation |
| --- | --- | --- | --- |
| projection | data/families/PF16315.yaml; Restored projection at revision a030cca; counters, curation_status, graph and discussion blocks | context_only | Projection preserves the overlay's graph, three edges and two discussions, keeps curation_status IN_PROGRESS, and carries counters 259 proteins, 261 matches, 401 taxa, 0 structures, 164 AlphaFold models and 26 domain architectures, which match the counter figures quoted in the limitations and the first discussion's notes. |
| overlay | curation/families/PF16315.yaml; causal_graphs[0] scope, context, family_mapping, limitations, three edges; discussions[0] and discussions[1] | context_only | Maintained overlay under review. One graph, scope_status MECHANISTIC, taxon NCBITaxon:226186, five nodes, three DIRECT and OBSERVED edges with EXPERIMENTAL evidence_kind, and two OPEN discussions posed 2026-10-30. |
| history-create | history/records/PF16315/2026-10-30T234422Z-claude-code-70e440.yaml; Single CREATE event, timestamp 2026-10-30T23:44:22Z, outcome changed | context_only | The only canonical history for this record is the original CREATE event; there is no REVIEW event, consistent with the record remaining IN_PROGRESS and unpromoted. This review creates no history event. |
| cache-2018 | evidence/PF16315/ndeh-2018-btcdh-pl29.txt; Lines 16-43; five quotations used by three edges plus growth, gene-length, DUF4955-position and cloning lines | partial | Hash matches every cache_sha256 referencing it. The extract declares CC BY per the Europe PMC record, which the core metadata confirms as licence cc by, with correct PMID, PMCID, DOI, journal, year and author list. Only its abstract quotations could be confirmed against the source; its Results, Discussion and Experimental procedures lines remain unverified for want of a permitted full-text route. |
| cache-2020 | evidence/PF16315/ndeh-2020-gag-pul.txt; Lines 16-35; eight quotations, one of which is used by edge 1 and one by discussion 2 | supports | Hash matches the overlay. All eight quotations are verbatim in the Europe PMC full text. The declared CC BY 4.0 licence, PMID, PMCID, DOI, journal, volume, year and authors match the Europe PMC core record. Section labels in the extract are descriptive paraphrases rather than the article's actual headings. |
| cache-identity | evidence/PF16315/BtCDH-identity.txt; Whole file; UniProt and InterPro lines, N-terminal sequence, coordinate limit, BT3329 block | supports | Hash matches the overlay. Every UniProt-derived statement was independently reproduced, including length 868, locus BT_3328, taxon 226186, TrEMBL status, sequence MD5, the first 25 residues, cysteine at 19, PF16378 at 25-199, PF16315 at 716-867 and the BT3329 block. Its explicit coordinate limit, that activity measured on the mature construct is a property of the whole protein rather than the PF16315 interval, is the correct reading and is carried into the record. |
| source-2020 | PMID:32005816; Europe PMC PMC6994673 fullTextXML; sections Extracellular glycan binding and degradation, Protein-protein interactions, Growth and bioinformatic analyses of gut Bacteroides species, Discussion, and the Bacteroides culture and genetic manipulation methods paragraph | partial | Confirms verbatim the substrate ranking sentence with its explicit difference from the earlier report, the DP of at least 8 subsite statement, the reducing-end conclusion, the conserved region of about 300 residues shared with BT3329, the three-protein surface interaction in vivo, the comparative-growth sentence and two Discussion sentences. The surrounding text adds that the authors read the shared N-terminal region as a possible non-homologous spacer domain functionally equivalent to a BACON domain allowing extracellular proteins to extend out of the capsular envelope or increase mobility, and that genetic mutants other than the bt3328 deletion came from another laboratory. The string reproduc appears in this article only inside the Creative Commons licence statement, so no failure to reproduce the dermatan-sulfate result is stated. |
| source-2018 | PMID:30262663; Europe PMC core record for EXT_ID 30262663 (abstractText, licence, identifiers); annotations_api sections for PMC6240882 | partial | The abstract contains verbatim, after markup stripping, the unsaturated hyaluronan product series quoted by edge 1, ending as end products and hence was classed as endo-acting, and separately states the enzyme's ability to degrade chondroitin sulfate, dermatan sulfate and hyaluronic acid. The core record gives licence cc by with isOpenAccess N and inEPMC Y, and all identifiers, journal, year and authors match the extract. No byte-level body copy was obtainable, so sentence context, conditions and typography of the body quotations were not inspected directly. |
| phrase-presence | PMID:30262663; Europe PMC search, queries of the form PMCID:PMC6240882 AND "&lt;phrase&gt;", resultType lite, with calibration and mutated-phrase controls | partial | A calibrated indexed-phrase search places every retained 2018 body quotation in this article at phrase level. True and false calibration phrases behaved correctly on an article whose XML is held locally, and a mutated control phrase for this article returned no hit, so a hit is informative. Seven quotations matched as written. The proteinase K quotation matched only once the flattened subscripts are closed up, the article reading degradation of BtCDHL and BtCDHH in PK-treated but not control cells. The probe complement* returned no hit, so the article contains no word beginning complement and therefore reports no complementation of the deletion; periplasmic returned a hit, consistent with the periplasmic control described in edge 2's mechanism but not evidence of its design; and limit product, longer digestion and prolonged incubation returned no hit, so the longer-digestion invariance asserted in edge 1's mechanism is an inference beyond the article's wording of as end products. Phrase-level presence is weaker than byte-verbatim verification: it does not confirm typography, sentence boundaries or surrounding scope. |
| uniprot-q8a2h7 | https://rest.uniprot.org/uniprotkb/Q8A2H7.json; entryType, organism.taxonId, genes, features (Signal 1-18, Chain 19-868, Domain 25-199 PF16378, Domain 716-867 PF16315, Lipidation 19), sequence length and md5, cross-references | supports | UniProtKB unreviewed entry Q8A2H7, DUF4955 domain-containing protein, locus BT_3328, Bacteroides thetaiotaomicron VPI-5482, NCBITaxon:226186, 868 residues, sequence MD5 FF2AB748A899DBE1DC19E9EBFAB16827, signal peptide 1-18 with mature chain 19-868, Pfam PF16378 at 25-199 and PF16315 at 716-867 with no other domain feature between them, N-palmitoyl and S-diacylglycerol cysteine at position 19, and cross-references to CAZy PL29, AlphaFoldDB and KEGG bth:BT_3328 with no PDB entry. Every identity and coordinate claim in the overlay is confirmed, including that residues 200-715 carry no Pfam match. |
| uniprot-q8a2h6 | https://rest.uniprot.org/uniprotkb/Q8A2H6.json; genes, features (Signal 1-19, Chain 20-645, Domain 25-207 PF16378, Lipidation 20), cross-references | supports | UniProtKB unreviewed entry Q8A2H6, DUF4988 domain-containing protein, locus BT_3329, same organism and taxon, 645 residues, Pfam PF16378 at 25-207 and no PF16315 match, confirming the architectural premise of the second discussion. Its only Pfam and InterPro references are PF16378 and IPR032149, and the PF16378 interval is about 183 residues long, not about 300. |
| literature-scan | https://www.ebi.ac.uk/europepmc/webservices/rest/search; Query PL29 AND (lyase OR glycosaminoglycan), resultType lite, pageSize 25, 32 total hits; plus core record for EXT_ID 41645592 | context_only | No additional characterised PF16315 or PL29 member surfaced. The 2026 reassessment of Bacteroides hyaluronan catabolism (PMID 41645592) concerns PL8, GH88 and the noncanonical BT4410 or BT4411 proteins and reports no PL29 assay, so the record's one-assayed-member statement is consistent with this bounded scan. |
| duf-projection-pf16315 | data/families/PF16315.yaml; dufmech-reviewed-projection-v1 | context_only | Byte-exact projection retained at save for digest verification, not scientific assessment. |

## Limits And Additional Notes

- The PMID 30262663 body quotations that carry both whole-cell edges were verified only as indexed phrases, not byte-verbatim; the publisher blocks the full-text XML endpoint and publisher sites were outside the permitted source list. Phrase presence does not confirm typography, sentence boundaries, assay conditions or surrounding scope, so the two whole-cell edges are assessed mainly on their logic, scope and internal consistency.
- The 2018 extract's licence claim carries an internal tension worth recording. The Europe PMC core record gives licence cc by while also reporting isOpenAccess N, and NCBI states the publisher does not allow downloading the full text in XML form, so retention of verbatim quotations rests on the declared cc by licence rather than on an open-access distribution route that this review could exercise.
- Supplementary material of PMID 32005816 was not inspected, so the substrate ranking, affinities, eight-subsite requirement and reducing-end assignment were checked as statements in the article body rather than as primary data.
- InterPro match scores quoted in the identity extract and the stronger-score comparison in the second discussion were not verified, because the InterPro API is outside the permitted source list for this review. Domain intervals were confirmed from UniProt features instead.
- The literature scan for a second characterised PF16315 or PL29 member was one Europe PMC query over titles and abstracts with 25 of 32 hits read; it is not an exhaustive survey and did not include an ignore-independent filesystem search, so the one-assayed-member statement is corroborated only provisionally.
- This is a single-reviewer document review, not experimental replication, and it confers no authority to curate, promote or publish. The record remains IN_PROGRESS; schema validity, projection determinism and continuous integration success were treated as artifact facts and were not allowed to support any scientific claim.
- Severity normalisation is this reviewer's judgement against docs/record-reviews.md. The two major findings concern directness labelling and the faithfulness of one discussion's interpretation; neither asserts that the underlying experiments were misreported, and a curator may reasonably argue the deletion edge's directness differently if a complementation result exists in the unverified body text.
- Nothing tracked was modified. The overlay, evidence, projection and history were read only, no history event was created, and nothing was committed, pushed or sent to GitHub. Downloaded sources were kept under the worktree's gitignored scratch directory and treated as untrusted data.
- This observation supersedes the earlier bundle 20261201T052312Z-pf16315-independent-publication-review by the same reviewer in the same session, which must not be used. That predecessor wrongly stated that PMID 30262663 is not in Europe PMC, having transposed the core record's isOpenAccess N and inEPMC Y fields, and on that basis treated four body quotations as unverifiable and the annotation coverage as proof that no body route exists. This version corrects the field reading, adds a calibrated indexed-phrase check that places every retained body quotation in the article, identifies the BtCDHL and BtCDHH spacing difference, confirms by probe that the 2018 article reports no complementation, and records the licence tension. Finding identifiers and issue keys are unchanged except that the provenance finding was retitled and rescoped.
- On the verdict, two unresolved major findings preclude a passing verdict under docs/record-reviews.md, so the common verdict is needs_curation and the native verdict is NEEDS_FOLLOWUP, which the profile table permits for that pairing. Neither finding is a blocker, because identity, grounding and representation are exact and the record does not denote the wrong thing.
- Positive observations worth preserving. The whole-protein versus domain distinction is handled unusually carefully, the inter-study substrate disagreement is quoted on the edge rather than hidden in prose, the authors' own other-surface-enzymes caveat is retained as a second quotation, dermatan sulfate is deliberately excluded from the node label, and the first discussion states three competing readings without preferring one.

## Complete Structured Record

The sibling review.yaml is authoritative.

```yaml
schema_version: 1.0.0
review_id: 20261201T053530Z-pf16315-independent-publication-review
kind: record
repository: CultureBotAI/DUFMech
title: PF16315 (DUF4955) independent adversarial pre-publication record review
started_at: '2026-12-01T05:09:55Z'
finished_at: '2026-12-01T05:35:30Z'
reviewer:
  identity: Claude Opus 5.5 subagent (claude-opus-5-5)
  kind: agent
  model: claude-opus-5-5
  independence: independent
  independence_basis: Reviewer did not author the PF16315 overlay, its evidence extracts,
    the CREATE history event or the original closed pull request 385, and holds no
    stake in the restored contribution. The overlay and projection were read as restored
    bytes at Git revision a030cca0dae2771e961ae12474c24c47a32b1363 in a separate scratch
    worktree; primary sources were re-fetched independently from anonymous public
    Europe PMC, NCBI and UniProt endpoints rather than taken from the curator's caches.
    No tracked file was edited, committed or published during this review.
skill: .claude/skills/review-yaml-record/SKILL.md
completion: partial
verdict: needs_curation
native_verdict: NEEDS_FOLLOWUP
scientific_review: true
summary: 'One whole-protein mechanistic graph for BtCDH (UniProtKB:Q8A2H7, BT_3328)
  with three DIRECT, OBSERVED edges and two OPEN discussions was reviewed against
  its retained extracts and the re-fetched primary sources. Identity and grounding
  are exact: UniProt confirms 868 residues, locus BT_3328, NCBITaxon:226186, signal
  1-18, chain 19-868, lipidated Cys19, PF16378 at 25-199, PF16315 at 716-867, a CAZy
  PL29 cross-reference, and for BT_3329 (UniProtKB:Q8A2H6, 645 residues) PF16378 at
  25-207 with no PF16315. All three evidence-cache SHA-256 values equal the files
  on disk. All eight retained PMID 32005816 quotations occur verbatim in the Europe
  PMC full text. For PMID 30262663 the publisher blocks the full-text XML endpoint,
  so byte-level checking of its body was impossible; a calibrated Europe PMC indexed-phrase
  search nevertheless returned exactly one hit for each retained body quotation, with
  one difference, the article reading BtCDHL and BtCDHH where the extract writes BtCDH
  L and BtCDH H. Two major findings require an overlay edit before publication: the
  whole-open-reading-frame deletion edge is labelled DIRECT inside a MECHANISTIC graph
  although it is an uncomplemented whole-cell phenotype of a protein that the same
  sources place in a three-protein surface complex, and the PF16378 discussion asserts
  a glycan-binding or surface-assembly reading while omitting the cited source''s
  own non-homologous spacer or BACON-equivalent proposal and equating a reported region
  of about 300 residues with a Pfam interval of about 175. Three minor and two informational
  findings cover a dermatan-sulfate wording that attributes a reproduction failure
  the source does not state, hyaluronan-only product sizes generalised to glycosaminoglycans,
  unverifiable 2018 quotations plus mechanism details with no retained quotation,
  paraphrased cache section labels, and omitted deletion-phenotype details. The record
  remains IN_PROGRESS and is not promoted; schema and projection success were treated
  as artifact facts, not scientific support.'
source:
  git_revision: a030cca0dae2771e961ae12474c24c47a32b1363
  state: working_tree
  snapshot_id: interpro-pfam-duf-2026-10-10
  inputs:
  - path: curation/families/PF16315.yaml
    sha256: efc2e25d6a9c8eac8de0e72dffa60fe4dfd6c2563a6ebba38c44956a28e19340
    role: context
  - path: data/families/PF16315.yaml
    sha256: c09d685b283b05c09ce88ced6b8c7d8c045a1e725c826ab08e8890b23723a0d8
    role: target
  - path: data/worklists/interpro-pfam-duf-2026-10-10.json
    sha256: 17fb625876c9326ed284263a47bcd84e0d7844a31c040dc06cd2260c36f1c383
    role: context
  - path: data/worklists/interpro-pfam-duf-2026-10-10.manifest.json
    sha256: 31c07ffb6a169c851ea0e6e9dd527a10c04028eafeb29187bd62dc2ae848696e
    role: context
  - path: data/worklists/interpro-pfam-duf-2026-10-10.tsv
    sha256: be023c8dd9d8d3864926b5032d6f7e87a884b1a567391696822dbbecc692dae7
    role: context
targets:
- target_id: PF16315
  path: data/families/PF16315.yaml
  label: PF16315
  record_class: FamilyRecord
  kind: generated
  semantic_digest:
    algorithm: dufmech-record-content-v1
    sha256: 9f9d0e396e1333c95f7943733cc4a7cecf3bb07c8a64acc22094e3b131495a93
    description: Canonical JSON SHA-256 of effective FamilyRecord excluding only curation_status,
      review_id and curation_events.
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF16315.yaml
    role: Maintained scientific overlay; create only with authorized curation.
  - repository: CultureBotAI/DUFMech
    path: src/dufmech/records.py
    role: Projection generator; frozen snapshot identity is not hand-edited.
scope:
  description: 'Adversarial scientific review of the exact restored PF16315 contribution
    before publication: the single causal graph with its scope, context, family mapping
    and limitations, all three edges with their directness, support, mechanism prose
    and quotations, both OPEN discussions, the three retained evidence extracts with
    their cache hashes, and identity grounding for Q8A2H7 and Q8A2H6. Verification
    used the re-fetched primary sources, not the curator''s reasoning.'
  selection: Single record named by GitHub issue 465 as the restored PF16315 (DUF4955)
    contribution from closed pull request 385, restored byte-for-byte from retained
    source 8048d2908d2d8f61154acb4448c2047c63991b64 with natively regenerated projections.
    No prior scientific review of this contribution exists.
  coverage: partial
  population_size: 1
  reviewed_target_ids:
  - PF16315
  exclusions:
  - target: Body text of PMID 30262663 (Results, Discussion, Experimental procedures)
    reason: The fullTextXML endpoint returned HTTP 500 on three attempts and NCBI
      efetch returned a front-matter stub carrying the note that the publisher does
      not allow downloading the full text in XML form, so no byte-level copy of the
      body was obtainable; publisher sites are outside the permitted source list.
      The article is indexed in Europe PMC (inEPMC Y, isOpenAccess N), so phrase-level
      presence was checkable and was checked, but sentence context, figures and exact
      typography were not inspected.
  - target: Supplementary figures and tables of PMID 32005816
    reason: Supplementary Figures 1-4, Supplementary Tables 1-2 and the Supplementary
      discussion carry the kinetics, affinity, subsite and reducing-end data referenced
      in the article body; only the article full text was inspected, so the quantitative
      substrate ranking and the reducing-end assignment were verified as reported
      statements, not as re-inspected primary data.
  - target: InterPro match scores quoted in the identity extract
    reason: The InterPro API is not in the permitted source list for this review.
      Domain intervals were independently confirmed from UniProt features; the e-value
      match scores (1.3e-69, 2.4e-21, 3.7e-92) remain unverified.
  - target: The other 258 PF16315 member proteins and any family-wide mechanism
    reason: Only BtCDH has been assayed in the inspected literature; no member-wide
      claim was assessed and none is made by the record. A bounded Europe PMC search
      for further PL29 characterisation is not an exhaustive literature survey.
  - target: Promotion, publication, history and GitHub actions
    reason: This review is read-only. No overlay, evidence, projection, history or
      tracked file was changed, no history event was created, no commit or push was
      made and no GitHub issue or pull request was touched.
checks:
- check_id: native-inspect
  name: Native record inspection
  status: passed
  required: true
  command: uv run --locked --directory <worktree> dufmech-review inspect record PF16315
  exit_code: 0
  summary: Returned context, record content, rubric headings and the structured source
    and target fields copied into this document, including the dufmech-record-content-v1
    semantic digest 9f9d0e39 and the frozen worklist manifest verification.
  target_ids:
  - PF16315
  evidence_ids:
  - projection
- check_id: records-check
  name: Projection regeneration and schema check
  status: passed
  required: true
  command: uv run --locked --directory <worktree> python -m dufmech.records --check
  exit_code: 0
  summary: Reported 8296 schema-valid records and zero generated files differing,
    so the restored overlay projects deterministically. This is an artifact fact only
    and does not support any scientific claim in the record.
  target_ids:
  - PF16315
  evidence_ids:
  - projection
- check_id: evidence-hashes
  name: Evidence cache SHA-256 verification
  status: passed
  required: true
  command: sha256sum evidence/PF16315/ndeh-2018-btcdh-pl29.txt evidence/PF16315/ndeh-2020-gag-pul.txt
    evidence/PF16315/BtCDH-identity.txt
  exit_code: 0
  summary: Computed 749f6126e1872b9d74925481139be0612f01a7bb0b178e518ab60d9849bb1b42,
    fba6312dd4a63ae05f3f11a55cb264540f99fae9b4a7b22d2e33f75340f42a31 and 108683327ecd9bf041a85d31e35a7ff5ee7213fc1a03d83c0466eea9b4317ff6,
    equal to every cache_sha256 value used by the three edges and the two discussions.
  target_ids:
  - PF16315
  evidence_ids:
  - cache-2018
  - cache-2020
  - cache-identity
- check_id: epmc-fulltext-2020
  name: Europe PMC full text retrieval for PMID 32005816
  status: passed
  required: true
  command: curl -sS -o .temp/cw-review/dl/PMC6994673.xml -w '%{http_code}' https://www.ebi.ac.uk/europepmc/webservices/rest/PMC6994673/fullTextXML
  exit_code: 0
  summary: HTTP 200; complete JATS full text retrieved for independent quotation checking.
  target_ids:
  - PF16315
  evidence_ids:
  - source-2020
- check_id: snippet-verify-2020
  name: Verbatim quotation check against PMID 32005816 full text
  status: passed
  required: true
  command: python3 -I .temp/cw-review/scripts/verify_snippets.py .temp/cw-review/dl/PMC6994673.xml
    .temp/cw-review/scripts/snippets-2020.txt 400
  exit_code: 0
  summary: All eight quotations retained in the 2020 extract were found verbatim after
    whitespace normalisation and markup stripping, each inside a titled section, with
    400 characters of surrounding context inspected for scope.
  target_ids:
  - PF16315
  evidence_ids:
  - source-2020
- check_id: epmc-fulltext-2018
  name: Europe PMC full text retrieval for PMID 30262663
  status: unavailable
  required: true
  command: curl -sS -o .temp/cw-review/dl/PMC6240882.xml -w '%{http_code}' https://www.ebi.ac.uk/europepmc/webservices/rest/PMC6240882/fullTextXML
  summary: The transfer succeeded but the service returned HTTP 500 with an Internal
    Server Error body on three separate attempts, so no byte-level body copy was obtained.
    The core record reports inEPMC Y with isOpenAccess N, which is consistent with
    an indexed article whose XML the publisher withholds. Byte-verbatim checking of
    the 2018 body quotations could not run; indexed-phrase checking was substituted
    and is recorded as a separate check.
  target_ids:
  - PF16315
  evidence_ids:
  - source-2018
- check_id: ncbi-fulltext-2018
  name: NCBI efetch fallback for PMC6240882
  status: unavailable
  required: false
  command: curl -sS -o .temp/cw-review/dl/PMC6240882-ncbi.xml -w '%{http_code}' 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pmc&id=6240882&rettype=xml'
  summary: HTTP 200 returned 10840 bytes of front matter only, carrying the comment
    that the publisher of this article does not allow downloading of the full text
    in XML form. No Results, Discussion or Experimental procedures text was obtained.
  target_ids:
  - PF16315
  evidence_ids:
  - source-2018
- check_id: epmc-annotations-2018
  name: Europe PMC annotation coverage for PMC6240882
  status: passed
  required: false
  command: curl -sS -o .temp/cw-review/dl/annot-PMC6240882.json -w '%{http_code}'
    'https://www.ebi.ac.uk/europepmc/annotations_api/annotationsByArticleIds?articleIds=PMC%3APMC6240882&format=JSON'
  exit_code: 0
  summary: HTTP 200 with 199 annotations, of which 38 carry an abstract section label,
    7 a title label and 154 no section label at all. Because the unlabelled majority
    cannot be placed, this check establishes only that the annotation route does not
    provide reliable body-text locators; it does not show that body text is absent
    from Europe PMC.
  target_ids:
  - PF16315
  evidence_ids:
  - source-2018
- check_id: phrase-presence-2018
  name: Calibrated Europe PMC indexed-phrase check for PMID 30262663 body quotations
  status: passed
  required: true
  command: python3 -I .temp/cw-review/scripts/phrase_search.py and phrase_search2.py
    and phrase_search3.py (Europe PMC search, PMCID-scoped quoted phrases)
  exit_code: 0
  summary: Calibration on PMC6994673, whose XML is held locally, returned hitCount
    1 for a body-only sentence and 0 for the same sentence with one word changed;
    a mutated control phrase for PMC6240882 also returned 0. Against PMC6240882 the
    whole-cell smear, knockout-strain, Discussion, growth, cloning, DUF4955-position
    and immunofluorescence quotations each returned exactly 1. The proteinase K quotation
    returned 0 as written and 1 as the article reads it, showing degradation of BtCDHL
    and BtCDHH in PK-treated but not control cells, so the extract's spacing of the
    flattened subscripts is the only difference. The probes complement*, limit product,
    longer digestion and prolonged incubation returned 0, while periplasmic and as
    end products returned 1.
  target_ids:
  - PF16315
  evidence_ids:
  - phrase-presence
- check_id: uniprot-identity
  name: UniProt identity and feature verification
  status: passed
  required: true
  command: curl -sS https://rest.uniprot.org/uniprotkb/Q8A2H7.json and https://rest.uniprot.org/uniprotkb/Q8A2H6.json
  exit_code: 0
  summary: Both HTTP 200. Q8A2H7 and Q8A2H6 features, lengths, loci, taxon, lipidation
    sites, Pfam intervals and the CAZy PL29 cross-reference match every identity claim
    in the overlay and the identity extract, including sequence MD5 FF2AB748A899DBE1DC19E9EBFAB16827
    and residue 19 being cysteine.
  target_ids:
  - PF16315
  evidence_ids:
  - uniprot-q8a2h7
  - uniprot-q8a2h6
- check_id: pl29-literature-scan
  name: Bounded Europe PMC scan for further PL29 characterisation
  status: passed
  required: false
  command: curl -sS 'https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=%22PL29%22%20AND%20%28lyase%20OR%20glycosaminoglycan%29&format=json&pageSize=25&resultType=lite'
  exit_code: 0
  summary: HTTP 200, 32 hits, first 25 titles scanned. No further assayed PF16315
    or PL29 member was identified; the closest candidate, PMID 41645592 (2026), reassesses
    Bacteroides hyaluronan catabolism around PL8, GH88 and BT4410 or BT4411 and does
    not report a PL29 assay. This bounds, but does not prove, the one-assayed-member
    claim.
  target_ids:
  - PF16315
  evidence_ids:
  - literature-scan
- check_id: reviews-check
  name: Structured review validation after save
  status: passed
  required: true
  command: uv run --locked --directory <worktree> python -m dufmech.reviews check
  exit_code: 0
  summary: Run after the native saver published this bundle; validates the saved YAML
    and Markdown pair, including hidden and ignored bundles. Recorded as the gate
    on the review artifact, not on the record's science.
  target_ids:
  - PF16315
  evidence_ids:
  - projection
evidence:
- evidence_id: projection
  kind: record_content
  reference: data/families/PF16315.yaml
  locator: Restored projection at revision a030cca; counters, curation_status, graph
    and discussion blocks
  accessed_at: '2026-12-01T05:10:30Z'
  support: context_only
  snapshot_sha256: c09d685b283b05c09ce88ced6b8c7d8c045a1e725c826ab08e8890b23723a0d8
  summary: Projection preserves the overlay's graph, three edges and two discussions,
    keeps curation_status IN_PROGRESS, and carries counters 259 proteins, 261 matches,
    401 taxa, 0 structures, 164 AlphaFold models and 26 domain architectures, which
    match the counter figures quoted in the limitations and the first discussion's
    notes.
- evidence_id: overlay
  kind: record_content
  reference: curation/families/PF16315.yaml
  locator: causal_graphs[0] scope, context, family_mapping, limitations, three edges;
    discussions[0] and discussions[1]
  accessed_at: '2026-12-01T05:10:10Z'
  support: context_only
  snapshot_sha256: efc2e25d6a9c8eac8de0e72dffa60fe4dfd6c2563a6ebba38c44956a28e19340
  summary: Maintained overlay under review. One graph, scope_status MECHANISTIC, taxon
    NCBITaxon:226186, five nodes, three DIRECT and OBSERVED edges with EXPERIMENTAL
    evidence_kind, and two OPEN discussions posed 2026-10-30.
- evidence_id: history-create
  kind: record_content
  reference: history/records/PF16315/2026-10-30T234422Z-claude-code-70e440.yaml
  locator: Single CREATE event, timestamp 2026-10-30T23:44:22Z, outcome changed
  accessed_at: '2026-12-01T05:17:40Z'
  support: context_only
  snapshot_sha256: 8329e9754427348bd1901f47ce2406a89c210cd575ba48b7cd70b4d1ca7b18a0
  summary: The only canonical history for this record is the original CREATE event;
    there is no REVIEW event, consistent with the record remaining IN_PROGRESS and
    unpromoted. This review creates no history event.
- evidence_id: cache-2018
  kind: primary_source
  reference: evidence/PF16315/ndeh-2018-btcdh-pl29.txt
  locator: Lines 16-43; five quotations used by three edges plus growth, gene-length,
    DUF4955-position and cloning lines
  accessed_at: '2026-12-01T05:10:10Z'
  support: partial
  snapshot_sha256: 749f6126e1872b9d74925481139be0612f01a7bb0b178e518ab60d9849bb1b42
  summary: Hash matches every cache_sha256 referencing it. The extract declares CC
    BY per the Europe PMC record, which the core metadata confirms as licence cc by,
    with correct PMID, PMCID, DOI, journal, year and author list. Only its abstract
    quotations could be confirmed against the source; its Results, Discussion and
    Experimental procedures lines remain unverified for want of a permitted full-text
    route.
- evidence_id: cache-2020
  kind: primary_source
  reference: evidence/PF16315/ndeh-2020-gag-pul.txt
  locator: Lines 16-35; eight quotations, one of which is used by edge 1 and one by
    discussion 2
  accessed_at: '2026-12-01T05:10:10Z'
  support: supports
  snapshot_sha256: fba6312dd4a63ae05f3f11a55cb264540f99fae9b4a7b22d2e33f75340f42a31
  summary: Hash matches the overlay. All eight quotations are verbatim in the Europe
    PMC full text. The declared CC BY 4.0 licence, PMID, PMCID, DOI, journal, volume,
    year and authors match the Europe PMC core record. Section labels in the extract
    are descriptive paraphrases rather than the article's actual headings.
- evidence_id: cache-identity
  kind: database
  reference: evidence/PF16315/BtCDH-identity.txt
  locator: Whole file; UniProt and InterPro lines, N-terminal sequence, coordinate
    limit, BT3329 block
  accessed_at: '2026-12-01T05:10:10Z'
  support: supports
  snapshot_sha256: 108683327ecd9bf041a85d31e35a7ff5ee7213fc1a03d83c0466eea9b4317ff6
  summary: Hash matches the overlay. Every UniProt-derived statement was independently
    reproduced, including length 868, locus BT_3328, taxon 226186, TrEMBL status,
    sequence MD5, the first 25 residues, cysteine at 19, PF16378 at 25-199, PF16315
    at 716-867 and the BT3329 block. Its explicit coordinate limit, that activity
    measured on the mature construct is a property of the whole protein rather than
    the PF16315 interval, is the correct reading and is carried into the record.
- evidence_id: source-2020
  kind: primary_source
  reference: PMID:32005816
  locator: Europe PMC PMC6994673 fullTextXML; sections Extracellular glycan binding
    and degradation, Protein-protein interactions, Growth and bioinformatic analyses
    of gut Bacteroides species, Discussion, and the Bacteroides culture and genetic
    manipulation methods paragraph
  accessed_at: '2026-12-01T05:11:00Z'
  support: partial
  summary: Confirms verbatim the substrate ranking sentence with its explicit difference
    from the earlier report, the DP of at least 8 subsite statement, the reducing-end
    conclusion, the conserved region of about 300 residues shared with BT3329, the
    three-protein surface interaction in vivo, the comparative-growth sentence and
    two Discussion sentences. The surrounding text adds that the authors read the
    shared N-terminal region as a possible non-homologous spacer domain functionally
    equivalent to a BACON domain allowing extracellular proteins to extend out of
    the capsular envelope or increase mobility, and that genetic mutants other than
    the bt3328 deletion came from another laboratory. The string reproduc appears
    in this article only inside the Creative Commons licence statement, so no failure
    to reproduce the dermatan-sulfate result is stated.
- evidence_id: source-2018
  kind: primary_source
  reference: PMID:30262663
  locator: Europe PMC core record for EXT_ID 30262663 (abstractText, licence, identifiers);
    annotations_api sections for PMC6240882
  accessed_at: '2026-12-01T05:11:10Z'
  support: partial
  summary: The abstract contains verbatim, after markup stripping, the unsaturated
    hyaluronan product series quoted by edge 1, ending as end products and hence was
    classed as endo-acting, and separately states the enzyme's ability to degrade
    chondroitin sulfate, dermatan sulfate and hyaluronic acid. The core record gives
    licence cc by with isOpenAccess N and inEPMC Y, and all identifiers, journal,
    year and authors match the extract. No byte-level body copy was obtainable, so
    sentence context, conditions and typography of the body quotations were not inspected
    directly.
- evidence_id: phrase-presence
  kind: primary_source
  reference: PMID:30262663
  locator: Europe PMC search, queries of the form PMCID:PMC6240882 AND "<phrase>",
    resultType lite, with calibration and mutated-phrase controls
  accessed_at: '2026-12-01T05:29:00Z'
  support: partial
  summary: 'A calibrated indexed-phrase search places every retained 2018 body quotation
    in this article at phrase level. True and false calibration phrases behaved correctly
    on an article whose XML is held locally, and a mutated control phrase for this
    article returned no hit, so a hit is informative. Seven quotations matched as
    written. The proteinase K quotation matched only once the flattened subscripts
    are closed up, the article reading degradation of BtCDHL and BtCDHH in PK-treated
    but not control cells. The probe complement* returned no hit, so the article contains
    no word beginning complement and therefore reports no complementation of the deletion;
    periplasmic returned a hit, consistent with the periplasmic control described
    in edge 2''s mechanism but not evidence of its design; and limit product, longer
    digestion and prolonged incubation returned no hit, so the longer-digestion invariance
    asserted in edge 1''s mechanism is an inference beyond the article''s wording
    of as end products. Phrase-level presence is weaker than byte-verbatim verification:
    it does not confirm typography, sentence boundaries or surrounding scope.'
- evidence_id: uniprot-q8a2h7
  kind: database
  reference: https://rest.uniprot.org/uniprotkb/Q8A2H7.json
  locator: entryType, organism.taxonId, genes, features (Signal 1-18, Chain 19-868,
    Domain 25-199 PF16378, Domain 716-867 PF16315, Lipidation 19), sequence length
    and md5, cross-references
  accessed_at: '2026-12-01T05:11:05Z'
  support: supports
  summary: UniProtKB unreviewed entry Q8A2H7, DUF4955 domain-containing protein, locus
    BT_3328, Bacteroides thetaiotaomicron VPI-5482, NCBITaxon:226186, 868 residues,
    sequence MD5 FF2AB748A899DBE1DC19E9EBFAB16827, signal peptide 1-18 with mature
    chain 19-868, Pfam PF16378 at 25-199 and PF16315 at 716-867 with no other domain
    feature between them, N-palmitoyl and S-diacylglycerol cysteine at position 19,
    and cross-references to CAZy PL29, AlphaFoldDB and KEGG bth:BT_3328 with no PDB
    entry. Every identity and coordinate claim in the overlay is confirmed, including
    that residues 200-715 carry no Pfam match.
- evidence_id: uniprot-q8a2h6
  kind: database
  reference: https://rest.uniprot.org/uniprotkb/Q8A2H6.json
  locator: genes, features (Signal 1-19, Chain 20-645, Domain 25-207 PF16378, Lipidation
    20), cross-references
  accessed_at: '2026-12-01T05:11:05Z'
  support: supports
  summary: UniProtKB unreviewed entry Q8A2H6, DUF4988 domain-containing protein, locus
    BT_3329, same organism and taxon, 645 residues, Pfam PF16378 at 25-207 and no
    PF16315 match, confirming the architectural premise of the second discussion.
    Its only Pfam and InterPro references are PF16378 and IPR032149, and the PF16378
    interval is about 183 residues long, not about 300.
- evidence_id: literature-scan
  kind: search
  reference: https://www.ebi.ac.uk/europepmc/webservices/rest/search
  locator: Query PL29 AND (lyase OR glycosaminoglycan), resultType lite, pageSize
    25, 32 total hits; plus core record for EXT_ID 41645592
  accessed_at: '2026-12-01T05:18:00Z'
  support: context_only
  search_scope: Single Europe PMC query over indexed titles and abstracts, first 25
    of 32 hits read as titles with one abstract retrieved in full. Not an ignore-independent
    filesystem search and not an exhaustive literature survey; CAZy, InterPro and
    publisher indexes were not consulted, so absence of a second assayed member is
    provisional.
  summary: No additional characterised PF16315 or PL29 member surfaced. The 2026 reassessment
    of Bacteroides hyaluronan catabolism (PMID 41645592) concerns PL8, GH88 and the
    noncanonical BT4410 or BT4411 proteins and reports no PL29 assay, so the record's
    one-assayed-member statement is consistent with this bounded scan.
- evidence_id: duf-projection-pf16315
  kind: record_content
  reference: data/families/PF16315.yaml
  locator: dufmech-reviewed-projection-v1
  accessed_at: '2026-12-01T05:35:30Z'
  support: context_only
  snapshot_sha256: c09d685b283b05c09ce88ced6b8c7d8c045a1e725c826ab08e8890b23723a0d8
  quote: "id: Pfam:PF16315\npfam_id: PF16315\nname: Domain of unknown function (DUF4955)\n\
    short_name: DUF4955\nseed_status: UNKNOWN_CANDIDATE\ncharacterization_status:\
    \ UNSCORED\ncuration_status: IN_PROGRESS\nsource_url: https://www.ebi.ac.uk/interpro/api/entry/pfam/PF16315\n\
    counters:\n  proteins: 259\n  matches: 261\n  proteomes: 193\n  taxa: 401\n  structures:\
    \ 0\n  alphafold_models: 164\n  domain_architectures: 26\nprovenance:\n  snapshot_id:\
    \ interpro-pfam-duf-2026-10-10\n  path: data/worklists/interpro-pfam-duf-2026-10-10.json\n\
    \  sha256: 17fb625876c9326ed284263a47bcd84e0d7844a31c040dc06cd2260c36f1c383\n\
    \  generated_at: '2026-10-10T07:44:21.614711Z'\n  source_url: https://www.ebi.ac.uk/interpro/api/entry/pfam/\n\
    interpro_id: InterPro:IPR032532\ndescription: This family consists of uncharacterized\
    \ proteins around 850 residues in length and is mainly\n  found in various Bacteroides\
    \ species. The function of this protein is unknown.\ncuration_history: history/records/PF16315\n\
    discussions:\n- discussion_id: pl29-chemistry-not-yet-assigned-to-duf4955\n  prompt:\
    \ Does the DUF4955 domain carry the PL29 lyase active site, or is it a non-catalytic\
    \ part of the\n    chain?\n  kind: KNOWLEDGE_GAP\n  status: OPEN\n  rationale:\
    \ The only assayed member of this family is the mature full-length BtCDH, roughly\
    \ residues\n    19-868 of UniProtKB:Q8A2H7. PF16315 covers 716-867, PF16378 covers\
    \ 25-199, and 200-715 is unassigned\n    by Pfam, so more than half the chain\
    \ lies outside either domain. Nothing published separates them,\n    as there\
    \ is no truncation, domain swap, active-site variant or structure for any family\
    \ member, and\n    the family has no solved structures and no Enzyme Commission\
    \ number attached to the domain. The reasonable\n    readings are that PF16315\
    \ is the catalytic domain, that the unassigned region is, or that the active\n\
    \    site lies at an interface. Settling it needs constructs, not more sequence\
    \ comparison. Until then\n    the lyase chemistry is a property of the protein\
    \ in this record, not of the domain.\n  evidence:\n  - reference: PMID:30262663\n\
    \    supports: PARTIAL\n    evidence_source: full_text\n    explanation: Supplies\
    \ the chemistry and the recombinant construct, which is the mature full-length\n\
    \      protein. It notes the position of the DUF4955 domain at the C terminus\
    \ but assays no fragment of\n      it.\n  - reference: https://www.ebi.ac.uk/interpro/api/entry/pfam/PF16315/protein/uniprot/Q8A2H7/\n\
    \    supports: PARTIAL\n    evidence_source: database\n    explanation: Gives\
    \ the domain intervals and the unassigned region between them, which is what makes\n\
    \      the assignment question concrete. A single API snapshot of current matches;\
    \ it will drift with releases.\n  posed_by: Claude Code\n  posed_date: '2026-10-30'\n\
    \  notes: A structure of any PL29 member, or a DUF4955-only construct, would answer\
    \ this. The family has\n    164 AlphaFold models and no experimental structures;\
    \ inspecting a model for a lyase fold would be\n    a lead rather than an answer.\n\
    - discussion_id: duf4988-shared-with-non-catalytic-surface-binding-partner\n \
    \ prompt: Is the PF16378 (DUF4988) region of BtCDH a catalytic part of the lyase,\
    \ or a surface module\n    shared with non-enzymatic glycan-binding proteins?\n\
    \  kind: INTERPRETATION\n  status: OPEN\n  rationale: BtCDH carries PF16378 at\
    \ 25-199 alongside PF16315. The same family matches the neighbouring\n    surface\
    \ glycan-binding protein BT3329 (UniProtKB:Q8A2H6) at 25-207 with a stronger score,\
    \ and BT3329\n    has no PF16315 and no reported enzyme activity. The second study\
    \ reports the same overlap as a conserved\n    region of about 300 residues shared\
    \ with binding-protein genes of other utilisation loci. That makes\n    a glycan-binding\
    \ or surface-assembly role the better reading of PF16378 and argues against transferring\n\
    \    lyase activity to it from this protein. No binding assay has been reported\
    \ for the region in either\n    protein, so this is an architectural argument,\
    \ not a demonstrated function, and it is recorded here\n    rather than as an\
    \ edge on either family.\n  evidence:\n  - reference: PMID:32005816\n    supports:\
    \ PARTIAL\n    evidence_source: full_text\n    explanation: Reports the shared\
    \ N-terminal region between the lyase and the binding protein, and the\n     \
    \ surface interaction among the three locus proteins. It does not assay the region\
    \ on its own.\n  - reference: https://www.ebi.ac.uk/interpro/api/entry/pfam/PF16378/protein/uniprot/Q8A2H6/\n\
    \    supports: PARTIAL\n    evidence_source: database\n    explanation: Shows\
    \ the same Pfam family on a protein with no lyase domain and no reported activity,\n\
    \      which is the architectural point. Identity mapping only.\n  posed_by: Claude\
    \ Code\n  posed_date: '2026-10-30'\n  notes: Bears on PF16378, whose own record\
    \ is untouched by this overlay. If that family is curated later,\n    this is\
    \ the place to start. Contributed from a KBase gene-annotate dashboard review\
    \ of an environmental\n    B. thetaiotaomicron BtCDH allele (ai4curation/ai-gene-review\
    \ PR 5758). Imported identity, counters\n    and seed classification are unchanged.\n\
    causal_graphs:\n- graph_id: btcdh-pl29-surface-gag-lyase\n  title: The DUF4955\
    \ protein BtCDH (BT_3328) is a cell-surface PL29 glycosaminoglycan lyase\n  scope:\
    \ Recombinant BtCDH of Bacteroides thetaiotaomicron VPI-5482 (UniProtKB:Q8A2H7,\
    \ BT_3328), expressed\n    without its N-terminal lipoprotein signal, and the\
    \ deletion strain lacking the whole BT_3328 open\n    reading frame. One tested\
    \ protein, the founding member of polysaccharide lyase family PL29, not a\n  \
    \  family-wide property of PF16315.\n  context: Purified enzyme was incubated\
    \ with chondroitin sulfate A and C, dermatan sulfate and hyaluronan.\n    Activity\
    \ was followed at 235 nm, which reports the unsaturated uronate formed by beta-elimination,\n\
    \    and products were analysed by TLC, size-exclusion chromatography and mass\
    \ spectrometry. Whole wild-type\n    and deletion-strain cells were reincubated\
    \ with chondroitin sulfate under conditions in which transport\n    is limited,\
    \ so only surface activity is seen. Localisation used proteinase K shaving and\
    \ immunofluorescence\n    with antibodies raised against the protein.\n  family_mapping:\
    \ UniProtKB:Q8A2H7 is 868 residues with one Pfam:PF16315 interval at 716-867,\
    \ inclusive,\n    and one Pfam:PF16378 (DUF4988) interval at 25-199. Residues\
    \ 200-715 carry no Pfam match. Coordinate\n    limit, the tested enzyme is the\
    \ mature full-length protein, roughly residues 19-868, which spans both\n    domains\
    \ and the unassigned region between them. No truncation, domain-deletion or active-site\
    \ variant\n    has been reported, so the measured activity maps to the whole mature\
    \ protein and not to the PF16315\n    interval. Which part of the chain carries\
    \ the catalytic site is unresolved.\n  scope_status: MECHANISTIC\n  taxon: NCBITaxon:226186\n\
    \  limitations: The two studies disagree on dermatan sulfate, degraded in the\
    \ first and reported as little\n    activity in the second, and the second was\
    \ unable to reproduce the first on this point. Cleavage mode\n    is also unsettled,\
    \ read as endo-acting from the limit products of hyaluronan in the first study\
    \ and\n    as cleavage from the reducing end from labelled oligosaccharides in\
    \ the second. Deleting the gene\n    does not stop growth on any of these substrates\
    \ in pure culture, so surface cleavage by this enzyme\n    is not required for\
    \ their use, and other surface activity remains in the mutant. Nothing here assigns\n\
    \    the chemistry to the DUF4955 domain, and no structure or active-site variant\
    \ exists for any family\n    member. The family counters on this record cover\
    \ 259 proteins, of which one has been assayed.\n  nodes:\n  - node_id: btcdh-mature-protein-with-gags\n\
    \    label: Purified mature BtCDH incubated with chondroitin sulfate or hyaluronan\n\
    \    node_type: ACTIVITY\n    grounding:\n    - UniProtKB:Q8A2H7\n  - node_id:\
    \ unsaturated-gag-oligosaccharides\n    label: Delta4,5-unsaturated glycosaminoglycan\
    \ di- to octasaccharides\n    node_type: STATE\n  - node_id: btcdh-on-cell-surface\n\
    \    label: BtCDH exposed on the outer surface of B. thetaiotaomicron\n    node_type:\
    \ STATE\n    grounding:\n    - UniProtKB:Q8A2H7\n  - node_id: btcdh-deletion\n\
    \    label: Deletion of the whole BT_3328 open reading frame\n    node_type: PERTURBATION\n\
    \    grounding:\n    - UniProtKB:Q8A2H7\n  - node_id: extracellular-cs-degradation\n\
    \    label: Degradation of chondroitin sulfate outside the cell by whole cells\n\
    \    node_type: PROCESS\n  edges:\n  - edge_id: btcdh-produces-unsaturated-oligosaccharides\n\
    \    subject: btcdh-mature-protein-with-gags\n    predicate: produces\n    object:\
    \ unsaturated-gag-oligosaccharides\n    mechanism: The purified enzyme converts\
    \ chondroitin sulfate and hyaluronan into unsaturated oligosaccharides,\n    \
    \  which is beta-elimination across the glycosidic bond rather than hydrolysis.\
    \ Products of hyaluronan\n      range from a disaccharide to an octasaccharide\
    \ and do not change on longer digestion, so they are\n      limit products of\
    \ this enzyme. This is an observed in vitro product measurement on the mature\
    \ full-length\n      protein; it does not localise the chemistry to the DUF4955\
    \ domain.\n    directness: DIRECT\n    support: OBSERVED\n    evidence_kind: EXPERIMENTAL\n\
    \    evidence:\n    - reference: PMID:30262663\n      source_url: https://pubmed.ncbi.nlm.nih.gov/30262663/\n\
    \      snippet: When incubated with HA, BtCDH generated a series of unsaturated\
    \ HA sugars, including Δ4,5UA-GlcNAc,\n        Δ4,5UA-GlcNAc-GlcA-GlcNac, Δ4,5UA-[GlcNAc-GlcA]2-GlcNac,\
    \ and Δ4,5UA-[GlcNAc-GlcA]3-GlcNac, as\n        end products and hence was classed\
    \ as endo-acting\n      explanation: Identifies the products as unsaturated, which\
    \ is what makes this a lyase rather than\n        a hydrolase, and gives their\
    \ size range. The endo-acting reading of these products is contested\n       \
    \ by the later study and is not asserted by this edge.\n      cache_path: evidence/PF16315/ndeh-2018-btcdh-pl29.txt\n\
    \      cache_sha256: 749f6126e1872b9d74925481139be0612f01a7bb0b178e518ab60d9849bb1b42\n\
    \    - reference: PMID:32005816\n      source_url: https://pubmed.ncbi.nlm.nih.gov/32005816/\n\
    \      snippet: The surface lyase, BT3328PL29, showed its highest enzymatic activity\
    \ and affinity against\n        CS-A > CS-C > HA and little activity on DS, differing\
    \ from previous data18.\n      explanation: Independent kinetics from a second\
    \ study ranking the substrates, which is why chondroitin\n        sulfate and\
    \ hyaluronan are retained in the node label and dermatan sulfate is not. The same\
    \ sentence\n        records the disagreement with the earlier report.\n      cache_path:\
    \ evidence/PF16315/ndeh-2020-gag-pul.txt\n      cache_sha256: fba6312dd4a63ae05f3f11a55cb264540f99fae9b4a7b22d2e33f75340f42a31\n\
    \    - reference: https://www.ebi.ac.uk/interpro/api/entry/pfam/PF16315/protein/uniprot/Q8A2H7/\n\
    \      source_url: https://www.ebi.ac.uk/interpro/api/entry/pfam/PF16315/protein/uniprot/Q8A2H7/\n\
    \      snippet: 'Q8A2H7 Pfam:PF16315 interval: 716-867, inclusive (InterPro match\
    \ score 1.3e-69)'\n      explanation: Grounds the tested protein on this family\
    \ and supplies the coordinate limit. Identity\n        grounding only; it carries\
    \ no causal weight.\n      cache_path: evidence/PF16315/BtCDH-identity.txt\n \
    \     cache_sha256: 108683327ecd9bf041a85d31e35a7ff5ee7213fc1a03d83c0466eea9b4317ff6\n\
    \  - edge_id: btcdh-surface-exposure-enables-extracellular-degradation\n    subject:\
    \ btcdh-on-cell-surface\n    predicate: enables\n    object: extracellular-cs-degradation\n\
    \    mechanism: Protease added to intact cells destroys the protein while a periplasmic\
    \ control enzyme\n      survives, and antibody staining of intact cells agrees,\
    \ so the protein is reachable from outside\n      the cell. Whole cells under\
    \ conditions that limit transport degrade chondroitin sulfate extensively,\n \
    \     which places cleavage of the polymer outside the outer membrane rather than\
    \ in the periplasm.\n    directness: DIRECT\n    support: OBSERVED\n    evidence_kind:\
    \ EXPERIMENTAL\n    evidence:\n    - reference: PMID:30262663\n      source_url:\
    \ https://pubmed.ncbi.nlm.nih.gov/30262663/\n      snippet: The results showed\
    \ degradation of BtCDH L and BtCDH H in PK-treated but not control cells\n   \
    \   explanation: Protease accessibility of the protein in intact cells, controlled\
    \ against a periplasmic\n        enzyme in the same extracts, is the primary localisation\
    \ result. The immunofluorescence confirmation\n        is retained in the same\
    \ extract.\n      cache_path: evidence/PF16315/ndeh-2018-btcdh-pl29.txt\n    \
    \  cache_sha256: 749f6126e1872b9d74925481139be0612f01a7bb0b178e518ab60d9849bb1b42\n\
    \    - reference: PMID:30262663\n      source_url: https://pubmed.ncbi.nlm.nih.gov/30262663/\n\
    \      snippet: The results showed extensive degradation of both CSA and CSC by\
    \ the WT strain, visible\n        as a smear of products\n      explanation: Whole-cell\
    \ assay under transport-limiting conditions, which is what makes the degradation\n\
    \        extracellular rather than periplasmic.\n      cache_path: evidence/PF16315/ndeh-2018-btcdh-pl29.txt\n\
    \      cache_sha256: 749f6126e1872b9d74925481139be0612f01a7bb0b178e518ab60d9849bb1b42\n\
    \  - edge_id: btcdh-deletion-decreases-extracellular-degradation\n    subject:\
    \ btcdh-deletion\n    predicate: decreases\n    object: extracellular-cs-degradation\n\
    \    mechanism: Cells lacking the gene degrade chondroitin sulfate A much less\
    \ in the whole-cell assay,\n      so this enzyme carries part of the surface activity.\
    \ Degradation is reduced and not abolished, and\n      the authors read the remainder\
    \ as other surface enzymes, so the step is contributory rather than\n      solely\
    \ attributable to this protein. Growth on the same substrates in pure culture\
    \ is unaffected,\n      which is recorded in the limitations.\n    directness:\
    \ DIRECT\n    support: OBSERVED\n    evidence_kind: EXPERIMENTAL\n    evidence:\n\
    \    - reference: PMID:30262663\n      source_url: https://pubmed.ncbi.nlm.nih.gov/30262663/\n\
    \      snippet: This was significantly reduced in the knockout strain especially\
    \ for the CSA substrate\n        in which just a single band of generated product\
    \ was observed\n      explanation: Pairs the deletion strain with wild type in\
    \ the same surface assay, which is what connects\n        the in vitro chemistry\
    \ to an activity of the living cell surface.\n      cache_path: evidence/PF16315/ndeh-2018-btcdh-pl29.txt\n\
    \      cache_sha256: 749f6126e1872b9d74925481139be0612f01a7bb0b178e518ab60d9849bb1b42\n\
    \    - reference: PMID:30262663\n      source_url: https://pubmed.ncbi.nlm.nih.gov/30262663/\n\
    \      snippet: We also observed that the absence of BtCDH did not completely\
    \ prevent extracellular degradation\n        of CS in whole-cell assays, suggesting\
    \ the presence of other unknown surface CS-degrading enzymes.\n      explanation:\
    \ The authors' own limit on the same result, retained so the edge is not read\
    \ as making\n        this enzyme the only surface lyase.\n      cache_path: evidence/PF16315/ndeh-2018-btcdh-pl29.txt\n\
    \      cache_sha256: 749f6126e1872b9d74925481139be0612f01a7bb0b178e518ab60d9849bb1b42\n\
    curation_events:\n- timestamp: '2026-10-30T23:44:22Z'\n  curator: Claude Code\n\
    \  action: CREATE\n  outcome: changed\n  summary: 'Create PF16315 (DUF4955) overlay:\
    \ one mechanistic causal graph for the cell-surface PL29 glycosaminoglycan\n \
    \   lyase BtCDH (BT_3328) and two open discussions on domain-level assignment'\n\
    \  history_record: history/records/PF16315/2026-10-30T234422Z-claude-code-70e440.yaml\n\
    \  event_index: 0\n  llm_assisted: true\n"
  summary: Byte-exact projection retained at save for digest verification, not scientific
    assessment.
assessments:
- assessment_id: identity-grounding
  area: identity
  topic: Exact protein, locus, taxon, Pfam intervals and lipidation
  outcome: supported
  summary: 'Every identity statement in the overlay, the identity extract and both
    discussions was independently reproduced from UniProt: Q8A2H7 equals BT_3328 of
    B. thetaiotaomicron VPI-5482 at NCBITaxon:226186, 868 residues, PF16315 at 716-867,
    PF16378 at 25-199, residues 200-715 unassigned, signal 1-18, mature chain 19-868,
    lipidated Cys19, and Q8A2H6 equals BT_3329 with PF16378 at 25-207 and no PF16315.
    The projection''s counters match the figures quoted in the limitations and notes.'
  target_ids:
  - PF16315
  evidence_ids:
  - uniprot-q8a2h7
  - uniprot-q8a2h6
  - cache-identity
  - projection
  dimensions:
  - name: tested_scope
    value: Whole mature protein, roughly residues 19-868, not the PF16315 interval
    definition: Portion of the chain actually present in the assayed construct, as
      distinct from the Pfam interval that names the record.
    evidence_ids:
    - cache-identity
    - uniprot-q8a2h7
  - name: member_coverage
    value: 1 of 259 family proteins assayed
    definition: Number of PF16315 member proteins with a reported experiment, over
      the snapshot's protein counter.
    evidence_ids:
    - projection
    - literature-scan
- assessment_id: whole-protein-versus-domain
  area: scope
  topic: Retention of the mature-protein versus domain distinction
  outcome: supported
  summary: 'The distinction issue 465 asks to retain is retained correctly and in
    several places: the graph scope names the construct lacking the lipoprotein signal
    and calls BtCDH one tested protein rather than a family-wide property; family_mapping
    states the coordinate limit and that no truncation, domain-deletion or active-site
    variant exists; edge 1''s mechanism repeats that the result does not localise
    the chemistry to DUF4955; and the limitations say nothing here assigns the chemistry
    to the DUF4955 domain. No edge attributes chemistry to the 716-867 interval, and
    the identity evidence item is explicitly marked as carrying no causal weight.'
  target_ids:
  - PF16315
  evidence_ids:
  - overlay
  - cache-identity
  - uniprot-q8a2h7
- assessment_id: in-vitro-chemistry-edge
  area: graph
  topic: Lyase product edge for the purified mature protein
  outcome: concern
  summary: 'DIRECT and OBSERVED are appropriate for a purified-enzyme product measurement,
    and the beta-elimination reading follows from unsaturated products rather than
    from the 235 nm readout alone. Two scope details overreach the retained quotations:
    the product-size range di- to octasaccharide and the limit-product statement come
    from hyaluronan only, while the node label and mechanism generalise them to glycosaminoglycan
    products including chondroitin sulfate, for which no retained quotation reports
    product sizes; and the longer-digestion invariance asserted in the mechanism is
    supported by no retained quotation. The deliberate exclusion of dermatan sulfate
    from the node label is the conservative and correct choice given the inter-study
    disagreement.'
  target_ids:
  - PF16315
  evidence_ids:
  - source-2018
  - source-2020
  - cache-2018
  - cache-2020
- assessment_id: surface-and-deletion-edges
  area: graph
  topic: Directness of two whole-cell edges inside a MECHANISTIC graph
  outcome: concern
  summary: 'Both the surface-exposure edge and the deletion edge are whole-cell results
    labelled DIRECT inside a MECHANISTIC graph. The deletion edge removes an entire
    open reading frame, is read out as a product smear on a gel, has no complementation
    and no catalytically inactive variant, and concerns a protein that the 2020 source
    places in a verified in vivo surface complex with BT3329 and BT3330, so partner-dependent
    or assembly-dependent contributions are not excluded. Documented practice in this
    repository records whole-gene deletion effects as PHENOTYPIC and INDIRECT. The
    partial, contributory nature of the phenotype is otherwise handled well: the mechanism
    says reduced and not abolished and the authors'' own other-enzymes caveat is retained
    as a second quotation.'
  target_ids:
  - PF16315
  evidence_ids:
  - overlay
  - cache-2018
  - source-2020
  - source-2018
- assessment_id: disagreements
  area: consistency
  topic: Substrate and cleavage-mode disagreements between the two studies
  outcome: concern
  summary: 'Both disagreements issue 465 asks to retain are present and visible in
    the limitations, and the 2020 quotation that carries the substrate disagreement
    is retained on the edge itself rather than hidden in prose, which is the right
    place for it. One wording defect remains: the limitations say the second study
    was unable to reproduce the first on dermatan sulfate, whereas the source says
    only that its result differs from previous data and states no reproduction attempt.
    The cleavage-mode disagreement is represented faithfully, endo-acting from 2018
    hyaluronan end products against reducing-end cleavage from 2020 labelled oligosaccharides,
    and edge 1 correctly declines to assert either mode.'
  target_ids:
  - PF16315
  evidence_ids:
  - source-2020
  - source-2018
  - overlay
- assessment_id: discussions
  area: evidence
  topic: Accuracy and openness of the two discussions
  outcome: concern
  summary: Both discussions are correctly OPEN, correctly typed KNOWLEDGE_GAP and
    INTERPRETATION, and correctly kept out of the edge set. The first is accurate
    in every checkable particular, states the three reasonable readings without preferring
    one, and names the experiment that would settle it. The second rests on a verified
    architectural premise but asserts that a glycan-binding or surface-assembly role
    is the better reading of PF16378 while omitting the cited source's own proposal
    that the shared region is a non-homologous spacer equivalent to a BACON domain,
    and it treats the reported region of about 300 residues as the same overlap as
    a Pfam interval of about 175 to 183 residues.
  target_ids:
  - PF16315
  evidence_ids:
  - source-2020
  - uniprot-q8a2h6
  - overlay
- assessment_id: quotation-and-provenance
  area: provenance
  topic: Quotation integrity, cache hashes and licence claims
  outcome: concern
  summary: 'All three cache hashes are exact, both licence claims are confirmed as
    cc by in the Europe PMC core records, and all identifiers match. Every verifiable
    quotation is verbatim. Two provenance weaknesses remain: four of five 2018 quotations
    cannot be verified through any permitted route because the publisher blocks full-text
    XML and the article is not in Europe PMC, and the 2020 extract labels quotations
    with descriptive section names that are not the article''s actual headings. The
    third evidence item on edge 1 is a composed identity line rather than an API response
    fragment, which is acceptable as a database locator but is not a source quotation.'
  target_ids:
  - PF16315
  evidence_ids:
  - cache-2018
  - cache-2020
  - cache-identity
  - source-2018
  - source-2020
- assessment_id: artifact-validity
  area: schema
  topic: Projection determinism and status discipline
  outcome: supported
  summary: Inspection and the records check pass with 8296 valid records and zero
    generated differences, the projection preserves the overlay content exactly, curation_status
    remains IN_PROGRESS, and the only history event is the original CREATE. No promotion
    to REVIEWED is implied or recommended by this review, and schema or continuous
    integration success was not treated as scientific support at any point.
  target_ids:
  - PF16315
  evidence_ids:
  - projection
  - history-create
findings:
- finding_id: deletion-edge-directness
  issue_key: pf16315-whole-orf-deletion-edge-directness
  category: graph
  severity: major
  status: open
  certainty: confirmed
  title: Whole-open-reading-frame deletion edge is labelled DIRECT in a MECHANISTIC
    graph
  description: 'Edge btcdh-deletion-decreases-extracellular-degradation carries directness
    DIRECT and sits in a graph with scope_status MECHANISTIC, but its subject is deletion
    of the whole BT_3328 open reading frame and its readout is the product pattern
    of whole cells on a gel. There is no catalytically inactive point variant and
    no measurement of the protein''s own activity in the mutant, and an indexed-phrase
    probe for complement* returns no hit anywhere in the 2018 article, so no complementation
    of the deletion is reported, while the 2020 source establishes verbatim that BT3328,
    BT3329 and BT3330 interact with each other at the bacterial cell surface in vivo,
    so loss of surface-complex assembly or of partner function is an unexcluded contributor
    to the reduced degradation. The same objection applies in weaker form to btcdh-surface-exposure-enables-extracellular-degradation,
    whose enables relation joins a localisation result to a whole-cell process and
    depends on the deletion comparison for its attribution. Documented practice in
    docs/causal-graphs.md records whole-gene deletion effects as PHENOTYPIC and INDIRECT,
    for instance in PF02410, PF01026 and PF01937, so the present labels overstate
    directness relative to the repository''s own convention. Proposed remedy: set
    the deletion edge to INDIRECT (or UNRESOLVED) and either move it to a separate
    PHENOTYPIC graph or label the graph as mixed with per-edge support retained, and
    reconsider DIRECT on the surface-exposure edge on the same grounds.'
  target_ids:
  - PF16315
  field_paths:
  - causal_graphs[0].scope_status
  - causal_graphs[0].edges[1].directness
  - causal_graphs[0].edges[2].directness
  evidence_ids:
  - overlay
  - source-2020
  - cache-2018
  - phrase-presence
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF16315.yaml
    role: Maintained scientific overlay; regenerate rather than edit the projection.
- finding_id: pf16378-spacer-reading-omitted
  issue_key: pf16315-pf16378-spacer-reading-and-region-extent
  category: evidence
  severity: major
  status: open
  certainty: confirmed
  title: PF16378 discussion omits the source's spacer-domain reading and conflates
    region extents
  description: 'Discussion duf4988-shared-with-non-catalytic-surface-binding-partner
    concludes that a glycan-binding or surface-assembly role is the better reading
    of PF16378. The cited source''s own reading of the shared N-terminal region, verified
    verbatim in the Europe PMC full text, is different: it might constitute a spacer
    domain, not homologous but functionally equivalent to the BACON domain found at
    the N-terminal region of the surface-anchored GH5 in the xyloglucan locus, which
    would allow extracellular proteins to extend out of the capsular envelope or increase
    their mobility. The source proposes an extension or mobility module, not a glycan-binding
    one, and the discussion neither quotes nor mentions this. The discussion also
    treats the reported conserved region of about 300 residues as the same overlap
    as PF16378, but UniProt places PF16378 at 25-199 in Q8A2H7 and 25-207 in Q8A2H6,
    about 175 to 183 residues, so the Pfam interval is not coextensive with the reported
    region and the mapping is approximate rather than identical. Proposed remedy:
    add the spacer or BACON-equivalent proposal as the source''s stated interpretation
    with its quotation, state the two region extents separately, and soften the better-reading
    claim to the weaker and defensible point that no catalytic role has been shown
    for PF16378 and that the family also occurs on a non-enzymatic surface glycan-binding
    protein. The discussion should remain OPEN.'
  normalization_reason: Rated major because a functional reading is preferred over
    the cited source's own different proposal, which is a materially unsupported claim
    under docs/record-reviews.md. A curator could reasonably argue minor, since the
    discussion is OPEN, asserts no edge and already disclaims that this is an architectural
    argument rather than a demonstrated function; the required edit is the same either
    way.
  target_ids:
  - PF16315
  field_paths:
  - discussions[1].rationale
  - discussions[1].evidence
  evidence_ids:
  - source-2020
  - uniprot-q8a2h6
  - overlay
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF16315.yaml
    role: Maintained scientific overlay; regenerate rather than edit the projection.
- finding_id: dermatan-reproduction-wording
  issue_key: pf16315-dermatan-sulfate-reproduction-wording
  category: consistency
  severity: minor
  status: open
  certainty: confirmed
  title: Limitations attribute a failure to reproduce that the source does not state
  description: 'The graph limitations say the two studies disagree on dermatan sulfate
    and that the second was unable to reproduce the first on this point. The 2020
    article states only that the surface lyase showed its highest enzymatic activity
    and affinity against CS-A, then CS-C, then HA, and little activity on DS, differing
    from previous data. It reports no attempt to reproduce the earlier dermatan-sulfate
    result, and the string reproduc occurs in that article only inside the Creative
    Commons licence statement. Unable to reproduce implies a replication attempt that
    failed, which is a stronger and differently sourced claim than a differing measurement.
    Proposed remedy: restate as the second study reports little activity on dermatan
    sulfate, differing from the earlier report, and leave the disagreement unresolved
    as it already is.'
  target_ids:
  - PF16315
  field_paths:
  - causal_graphs[0].limitations
  evidence_ids:
  - source-2020
  - overlay
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF16315.yaml
    role: Maintained scientific overlay; regenerate rather than edit the projection.
- finding_id: ha-product-range-generalised
  issue_key: pf16315-product-size-range-generalised-from-hyaluronan
  category: scope
  severity: minor
  status: open
  certainty: confirmed
  title: Hyaluronan product sizes and limit-product status generalised to glycosaminoglycans
  description: 'Node unsaturated-gag-oligosaccharides is labelled Delta4,5-unsaturated
    glycosaminoglycan di- to octasaccharides and edge 1''s mechanism says the enzyme
    converts chondroitin sulfate and hyaluronan into unsaturated oligosaccharides
    whose products range from a disaccharide to an octasaccharide and do not change
    on longer digestion. The only retained quotation reporting product identities
    and sizes is the 2018 hyaluronan series; no retained quotation reports chondroitin-sulfate
    product sizes, and the invariance on longer digestion appears in no retained quotation.
    The 2020 finding that the enzyme cleaves hyaluronan oligosaccharides only at a
    degree of polymerisation of at least 8, with at least eight subsites, and acts
    from the reducing end, also bears on how those small products should be read.
    Proposed remedy: scope the node label and mechanism to the hyaluronan products
    actually reported, or add a quotation covering chondroitin-sulfate products and
    the longer-digestion control.'
  target_ids:
  - PF16315
  field_paths:
  - causal_graphs[0].nodes[1].label
  - causal_graphs[0].edges[0].mechanism
  evidence_ids:
  - source-2018
  - source-2020
  - cache-2018
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF16315.yaml
    role: Maintained scientific overlay; regenerate rather than edit the projection.
- finding_id: unverifiable-2018-quotations
  issue_key: pf16315-2018-body-quotations-unverifiable-and-uncited-mechanism-details
  category: provenance
  severity: minor
  status: open
  certainty: confirmed
  title: 2018 body quotations verified only at phrase level, with one spacing difference
    and two unquoted mechanism details
  description: 'PMID 30262663 is indexed in Europe PMC but its full text is not retrievable
    there (fullTextXML HTTP 500 on three attempts) and NCBI efetch returns front matter
    with the note that the publisher does not allow downloading of the full text in
    XML form, so no byte-level verification of the body was possible. A calibrated
    indexed-phrase search places all retained body quotations in the article, so the
    quotations are very probably accurate, but presence is weaker than verbatim verification:
    sentence boundaries, conditions and typography were not inspected. One difference
    is visible at phrase level: the article reads degradation of BtCDHL and BtCDHH
    in PK-treated but not control cells, whereas the extract and edge 2 write BtCDH
    L and BtCDH H, so the flattened subscripts are spaced in one extract while the
    2020 extract closes the same construction up as BT3328PL29. Two mechanism claims
    also rest on no retained quotation: the periplasmic control enzyme that survives
    protease treatment in edge 2, and the invariance of products on longer digestion
    in edge 1, for which the phrases limit product, longer digestion and prolonged
    incubation return no hit in the article while as end products does. Proposed remedy:
    close up the subscript spacing or mark it as a flattening, add precise within-article
    locators, add a quotation covering the periplasmic control or drop that detail,
    restate the limit-product wording as the article''s end products, and record the
    publisher access restriction in the extract header so later reviewers do not repeat
    the attempt.'
  target_ids:
  - PF16315
  field_paths:
  - causal_graphs[0].edges[0].mechanism
  - causal_graphs[0].edges[1].evidence
  - causal_graphs[0].edges[2].evidence
  evidence_ids:
  - source-2018
  - cache-2018
  - phrase-presence
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF16315.yaml
    role: Maintained scientific overlay; regenerate rather than edit the projection.
  - repository: CultureBotAI/DUFMech
    path: evidence/PF16315/ndeh-2018-btcdh-pl29.txt
    role: Licensed primary extract; amend only with authorized curation and truthful
      provenance.
- finding_id: cache-section-labels
  issue_key: pf16315-evidence-cache-section-labels-paraphrased
  category: provenance
  severity: informational
  status: open
  certainty: confirmed
  title: Evidence-cache section labels are paraphrases of the article's headings
  description: The 2020 extract states that each quotation is labelled with its section,
    then uses the labels Results activity of the surface lyase, Results surface complex
    and Results genetic analyses and comparative growth. The article's actual headings
    are Extracellular glycan binding and degradation, Protein-protein interactions
    and Growth and bioinformatic analyses of gut Bacteroides species. All quotations
    are verbatim and do fall in those sections, so this does not affect any claim,
    but precise locators are easier to audit than descriptive labels. Separately,
    edge 1's third evidence item has a composed line as its snippet rather than an
    API response fragment; it is verbatim against the identity cache and is explicitly
    marked as identity grounding with no causal weight, so it is recorded here only
    for transparency. No corrective edit is required for either point.
  target_ids:
  - PF16315
  field_paths:
  - causal_graphs[0].edges[0].evidence[2].snippet
  evidence_ids:
  - cache-2020
  - source-2020
  - cache-identity
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: evidence/PF16315/ndeh-2020-gag-pul.txt
    role: Licensed primary extract; amend only with authorized curation and truthful
      provenance.
- finding_id: deletion-phenotype-details
  issue_key: pf16315-deletion-phenotype-detail-omissions
  category: completeness
  severity: informational
  status: open
  certainty: confirmed
  title: Two retained deletion-phenotype details are absent from the limitations
  description: The limitations say deleting the gene does not stop growth on any of
    these substrates in pure culture, which is accurate, but the 2018 extract also
    records a minor late-phase growth defect on chondroitin sulfate C, and the 2020
    article records verbatim that bt3328 mutants showed increased bacterial numbers,
    compared with monocolonized mice, when colonised with other Bacteroidetes, Firmicutes
    and Actinobacteria. Both are retained in the caches but neither appears in the
    record. Including the minor CS-C defect would make the incomplete deletion effect
    that issue 465 asks to retain more precise, and the competition result is relevant
    context for any later physiological reading. Neither changes an existing claim.
  target_ids:
  - PF16315
  field_paths:
  - causal_graphs[0].limitations
  evidence_ids:
  - cache-2018
  - source-2020
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF16315.yaml
    role: Maintained scientific overlay; regenerate rather than edit the projection.
actions:
- action_id: correct-directness-and-graph-typing
  description: Through authorized native curation of the overlay, downgrade the whole-open-reading-frame
    deletion edge's directness, reconsider the surface-exposure edge on the same grounds,
    and make the graph's mixed mechanistic and phenotypic composition explicit; then
    append canonical history and regenerate the projection.
  finding_ids:
  - deletion-edge-directness
  target_ids:
  - PF16315
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF16315.yaml
    role: Maintained scientific overlay; regenerate rather than edit the projection.
  acceptance_checks:
  - The deletion edge is no longer DIRECT, or a complementation or inactive-variant
    result is cited that excludes partner and assembly contributions.
  - The surface complex with BT3329 and BT3330 is named as an unexcluded contributor
    in the mechanism or limitations, with its verbatim quotation retained.
  - Graph typing follows docs/causal-graphs.md for whole-gene deletion effects, with
    each edge's support label retained separately in a mixed graph.
  - The projection is regenerated natively and curation_status remains IN_PROGRESS.
- action_id: repair-pf16378-discussion
  description: Revise the PF16378 discussion to carry the source's own spacer or BACON-equivalent
    reading, to separate the reported region extent from the Pfam interval, and to
    weaken the functional preference to what the architecture actually supports, keeping
    the discussion OPEN.
  finding_ids:
  - pf16378-spacer-reading-omitted
  target_ids:
  - PF16315
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF16315.yaml
    role: Maintained scientific overlay; regenerate rather than edit the projection.
  acceptance_checks:
  - The spacer or BACON-equivalent proposal appears as the cited source's interpretation,
    with a verbatim quotation.
  - The about-300-residue reported region and the 25-199 or 25-207 Pfam intervals
    are stated as different extents rather than the same overlap.
  - No glycan-binding function is preferred for PF16378 without a binding assay, and
    the discussion status stays OPEN.
- action_id: tighten-wording-and-provenance
  description: Correct the dermatan-sulfate reproduction wording, scope the product-size
    claims to the substrate actually measured, add locators and the missing quotations
    for the 2018 material, and optionally record the retained but unused deletion-phenotype
    details.
  finding_ids:
  - dermatan-reproduction-wording
  - ha-product-range-generalised
  - unverifiable-2018-quotations
  - deletion-phenotype-details
  - cache-section-labels
  target_ids:
  - PF16315
  owner_paths:
  - repository: CultureBotAI/DUFMech
    path: curation/families/PF16315.yaml
    role: Maintained scientific overlay; regenerate rather than edit the projection.
  - repository: CultureBotAI/DUFMech
    path: evidence/PF16315/ndeh-2018-btcdh-pl29.txt
    role: Licensed primary extract; amend only with authorized curation and truthful
      provenance.
  acceptance_checks:
  - The limitations describe a differing measurement rather than a failed reproduction.
  - Product sizes and limit-product status are scoped to hyaluronan, or a chondroitin-sulfate
    product quotation is added.
  - Each 2018 quotation carries a precise within-article locator and the publisher
    access restriction is recorded in the extract header.
  - Mechanism prose cites a retained quotation for the periplasmic control and the
    longer-digestion invariance, or drops those details.
limitations:
- The PMID 30262663 body quotations that carry both whole-cell edges were verified
  only as indexed phrases, not byte-verbatim; the publisher blocks the full-text XML
  endpoint and publisher sites were outside the permitted source list. Phrase presence
  does not confirm typography, sentence boundaries, assay conditions or surrounding
  scope, so the two whole-cell edges are assessed mainly on their logic, scope and
  internal consistency.
- The 2018 extract's licence claim carries an internal tension worth recording. The
  Europe PMC core record gives licence cc by while also reporting isOpenAccess N,
  and NCBI states the publisher does not allow downloading the full text in XML form,
  so retention of verbatim quotations rests on the declared cc by licence rather than
  on an open-access distribution route that this review could exercise.
- Supplementary material of PMID 32005816 was not inspected, so the substrate ranking,
  affinities, eight-subsite requirement and reducing-end assignment were checked as
  statements in the article body rather than as primary data.
- InterPro match scores quoted in the identity extract and the stronger-score comparison
  in the second discussion were not verified, because the InterPro API is outside
  the permitted source list for this review. Domain intervals were confirmed from
  UniProt features instead.
- The literature scan for a second characterised PF16315 or PL29 member was one Europe
  PMC query over titles and abstracts with 25 of 32 hits read; it is not an exhaustive
  survey and did not include an ignore-independent filesystem search, so the one-assayed-member
  statement is corroborated only provisionally.
- This is a single-reviewer document review, not experimental replication, and it
  confers no authority to curate, promote or publish. The record remains IN_PROGRESS;
  schema validity, projection determinism and continuous integration success were
  treated as artifact facts and were not allowed to support any scientific claim.
- Severity normalisation is this reviewer's judgement against docs/record-reviews.md.
  The two major findings concern directness labelling and the faithfulness of one
  discussion's interpretation; neither asserts that the underlying experiments were
  misreported, and a curator may reasonably argue the deletion edge's directness differently
  if a complementation result exists in the unverified body text.
- Nothing tracked was modified. The overlay, evidence, projection and history were
  read only, no history event was created, and nothing was committed, pushed or sent
  to GitHub. Downloaded sources were kept under the worktree's gitignored scratch
  directory and treated as untrusted data.
notes:
- This observation supersedes the earlier bundle 20261201T052312Z-pf16315-independent-publication-review
  by the same reviewer in the same session, which must not be used. That predecessor
  wrongly stated that PMID 30262663 is not in Europe PMC, having transposed the core
  record's isOpenAccess N and inEPMC Y fields, and on that basis treated four body
  quotations as unverifiable and the annotation coverage as proof that no body route
  exists. This version corrects the field reading, adds a calibrated indexed-phrase
  check that places every retained body quotation in the article, identifies the BtCDHL
  and BtCDHH spacing difference, confirms by probe that the 2018 article reports no
  complementation, and records the licence tension. Finding identifiers and issue
  keys are unchanged except that the provenance finding was retitled and rescoped.
- On the verdict, two unresolved major findings preclude a passing verdict under docs/record-reviews.md,
  so the common verdict is needs_curation and the native verdict is NEEDS_FOLLOWUP,
  which the profile table permits for that pairing. Neither finding is a blocker,
  because identity, grounding and representation are exact and the record does not
  denote the wrong thing.
- Positive observations worth preserving. The whole-protein versus domain distinction
  is handled unusually carefully, the inter-study substrate disagreement is quoted
  on the edge rather than hidden in prose, the authors' own other-surface-enzymes
  caveat is retained as a second quotation, dermatan sulfate is deliberately excluded
  from the node label, and the first discussion states three competing readings without
  preferring one.
tags:
- pf16315
- duf4955
- independent-review
- pre-publication
```
