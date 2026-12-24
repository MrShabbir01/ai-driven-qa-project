# A5 — Independent Review of Data Flow Diagrams and ER Model

Act as an independent senior QA architect and data-modelling reviewer. Review `docs/03-data-model.md` for correctness, completeness, consistency, traceability, and evidence quality. This is an independent review, not an implementation task. The target is Practice Software Testing Toolshop; the owner has selected Sprint 5 — Full Platform as the current target but has not verified every Sprint 5 feature in the live runtime.

## Sources

Read and compare `AGENTS.md`, `docs/03-data-model.md`, `docs/01-srs.md` (v1.1), `docs/02-architecture.md`, `docs/00-ai-review-log.md`, `docs/00-ai-usage-log.md`, the checked-in OpenAPI specification, the captured feature inventory and relevant evidence/screenshots. Inspect the official architecture documentation at <https://testsmith-io.github.io/practice-software-testing/#/architecture> and Sprint 5 documentation at <https://testsmith-io.github.io/practice-software-testing/#/sprints/sprint5?id=sprint-5-full-platform>. Repository files are primary evidence. Report missing sources and access limits; do not invent contents. Do not use live API calls, modify application data, or treat official documentation as runtime proof or proof of physical database schema.

Use the project evidence labels consistently: `[Observed]`, `[Contract]`, `[Official Documentation]`, `[Inferred]`, and `[verify]`. Never create SRS IDs or infer that the UI calls an API operation without evidence. Distinguish documentation errors from unresolved runtime or implementation questions.

## Review scope

Review the following:

1. **Level-0 DFD:** one Toolshop process; supported external entities; meaningful, correctly directed data flows; unsupported actors/integrations; consistency with SRS and architecture.
2. **Level-1 DFD:** at least five distinct processes and four logical stores; responsibilities and flow direction; process-mediated store access; consistency with API and SRS; UI/API distinction; relevant omitted capabilities. Verify whether API consumer/Administrator flows reach favourites and account/invoice processes.
3. **Conceptual ER model:** at least six entities; conceptual primary keys; justified FK-like links; explicit cardinalities and optionality; no unsupported physical-schema claims. Specifically assess Cart–CartItem minimum cardinality, Invoice–InvoiceLine minimum cardinality, Product–Brand/Category cardinality, whether Order is supported, and User/Cart/Favorite/Message/Product/Invoice associations.
4. **Process responsibilities:** clarity and separation of all six processes, especially overlap between authentication and account/profile and ownership of profile, invoices, favourites, and messages.
5. **Data-focused test ideas:** evidence for expected results; unresolved business rules; executable evidence/data availability; explicit `[verify]` where an oracle is not established. Do not turn an assumption into a definitive expected result.
6. **Traceability and consistency:** SRS requirement IDs, API IDs, architecture operations, Sprint 5 documentation, and prior review decisions. Do not create requirements.
7. **Mermaid diagrams:** enumerate every diagram; inspect code fences, diagram type, syntax, readability, and agreement with tables. Use an already available renderer if present; do not install dependencies. Distinguish source inspection from successful rendering.

Treat these as review leads, not predetermined findings: missing API consumer/Administrator links to favourites and account/invoices; potentially overstated minimum cardinalities for cart items and invoice lines; potentially overstrong Product–Brand/Category cardinalities; overlapping authentication/account responsibilities; test ideas with unresolved oracles. Verify each before raising it. Explain checked leads that do not become findings.

## Findings

Raise only meaningful, evidence-supported findings. For each, provide a unique ID `A5-R1-001`, `A5-R1-002`, etc.; severity Critical/High/Medium/Low; affected section/diagram; specific issue; evidence references including files, IDs, operation IDs, or documentation section; impact on modelling or QA; recommended correction; confidence High/Medium/Low. Every finding decision status must be `Pending Human Decision`. Do not decide for the owner.

## Deliverables and permitted changes


Update `docs/00-ai-review-log.md` with each finding as `Pending Human Decision`, including ID, severity, concise description, and a blank/pending reason. Update `docs/00-ai-usage-log.md` with actual review activity and actual tools/model only where known; do not invent time saved. Save this prompt as `docs/prompts/A5-R1-data-model-review-prompt.md`.

Do not modify `docs/03-data-model.md`, `docs/01-srs.md`, `docs/02-architecture.md`, API/evidence files, application code, tests, configuration, or CI. Do not install dependencies. Do not commit or push. The review report path is an explicit exception to the initial three-file list because the report is itself a required deliverable and the owner authorized its creation.

## Final validation

Confirm the data-model document is unchanged; IDs are unique and each is pending in the review log; the report and prompt are saved at their specified paths; usage log is updated without invented time saved; `git diff --check` passes; and unrelated existing workspace changes are preserved. Report changed files, validation, and concise findings, then wait for owner decisions before correcting anything.


# A5 — Apply Accepted Data Model Review Findings

You are working on the AI-ASSISTED-TESTING project.


Your task is to apply all six findings to `docs/03-data-model.md` and update the project review evidence.

## 1. Accepted decisions

Record these decisions exactly as Accepted:

| Finding ID | Severity | Decision | Reason                                                                                                                                                                                        |
| ---------- | -------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A5-R1-001  | Medium   | Accepted | The Level-1 DFD omits documented API-consumer flows to favourites and account/invoice processes. Adding these flows improves API-boundary completeness without implying verified UI journeys. |
| A5-R1-002  | Medium   | Accepted | The current Cart–CartItem and Invoice–InvoiceLine cardinalities imply minimum-one participation, which the available API contract does not establish.                                         |
| A5-R1-003  | Medium   | Accepted | Product response nesting does not prove mandatory database participation in Brand and Category relationships.                                                                                 |
| A5-R1-004  | Low      | Accepted | P1 and P5 have overlapping profile responsibilities. Clarifying ownership improves process boundaries and test traceability.                                                                  |
| A5-R1-005  | Medium   | Accepted | InvoiceRequest requires cart_id, but the conceptual ER model omits the Cart–Invoice association. The association should be represented with unresolved cardinality clearly marked.            |
| A5-R1-006  | Low      | Rejected | The finding is rejected because adding API-003 to DATA-TI-012 is not necessary to make the test idea meaningful or actionable.                                                                |

## 2. Update docs/03-data-model.md

Apply the following corrections.

### A5-R1-001 — API actor flows

Update the Level-1 DFD to show clearly labelled API-consumer flows to:

- P3 — Product details and favourites.
- P5 — Customer account and invoices.

Verify that all relevant documented API operations are represented consistently.

Do not imply that these API operations have been verified as UI journeys.

### A5-R1-002 — Cart and Invoice cardinalities

Correct the Cart–CartItem and Invoice–InvoiceLine relationships so that the diagram does not assert an unsupported minimum of one child record.

Use a non-committal or explicitly `[verify]` representation.

Do not claim that zero-item carts or zero-line invoices are confirmed runtime behavior.

Keep the relationship catalogue consistent with the diagram.

### A5-R1-003 — Product, Brand and Category cardinalities

Revise the Product–Brand and Product–Category relationships so they do not assert mandatory participation unsupported by the available evidence.

Clearly distinguish the API response association from an actual database constraint.

Keep unresolved cardinality marked `[verify]`.

### A5-R1-004 — Process responsibility

Clarify the responsibility boundary between P1 and P5.

Assign current-user/profile retrieval to one process or explicitly document the division of responsibility.

Ensure the DFD, process descriptions, and traceability table agree.

### A5-R1-005 — Cart–Invoice association

Add a conceptual Cart–Invoice association to the ER diagram and relationship catalogue.

Base the association on `InvoiceRequest.cart_id`.

Mark cardinality and persistence semantics `[verify]`.

Do not claim that cart_id proves a physical foreign key, one-to-one relationship, or confirmed invoice lifecycle.

### A5-R1-006 — Test traceability

The finding is rejected because adding API-003 to DATA-TI-012 is not necessary to make the test idea meaningful or actionable.

## 3. Review log

Update `docs/00-ai-review-log.md`.

For all six findings:

- Record the exact finding ID.
- Preserve severity.
- Set decision to `Accepted`.
- Include the human-agreed reason from section 1.
- Do not change previous review decisions.

## 4. Usage log

Update `docs/00-ai-usage-log.md` with the A5-R1 correction activity.

Record the actual tool/model only if known.

Do not invent time saved. Leave that field for the human reviewer.

## 5. Strict scope

You may modify only:

- `docs/03-data-model.md`
- `docs/00-ai-review-log.md`
- `docs/00-ai-usage-log.md`

Do not modify:

- `docs/01-srs.md`
- `docs/02-architecture.md`
- API specifications or evidence files
- Application code
- Playwright tests
- Configuration or CI workflows
- The original A5-R1 review report

Do not install dependencies.

Do not run live API calls or modify application data.

Do not commit or push.

The human reviewer will save this prompt manually in `docs/prompts/`.

## 6. Validation

After applying corrections:

1. Confirm all six accepted findings have been addressed.
2. Check that the Level-0 and Level-1 DFD descriptions match their diagrams.
3. Check that the ER diagram and relationship catalogue agree.
4. Check that all entities retain their conceptual keys.
5. Check that unresolved cardinalities remain explicitly marked `[verify]`.
6. Check that all SRS and API requirement IDs are valid and unchanged.
7. Confirm the review log records all six findings.
8. Report the exact files changed and validation results.

Do not claim visual Mermaid rendering was verified unless an actual renderer was used.

## 7. Final report

Summarize each of the six corrections, validation results, and any remaining `[verify]` items.

Do not make additional design changes outside the six accepted findings.
