# Toolshop QA Strategy — Version 2

> **Status: Revised human-reviewed version.** STRATEGY-R1 findings STRATEGY-R1-001 through STRATEGY-R1-008 were accepted by the human owner and their corrections are applied here. This document preserves the initial draft history below. No application/runtime verification or test execution is claimed.

| Version | Status | Change |
|---|---|---|
| 1 | Initial AI-generated draft | Initial scope, test mix, risks, criteria, and evidence qualifications; not human-approved. |
| 2 | Human-reviewed revision | Applied the eight accepted STRATEGY-R1 corrections; no source requirements, runtime evidence, or test outcomes were changed or added. |

## 1. Purpose, objectives, and evidence basis

This strategy defines how the project will plan and report evidence-based verification of the customer-facing Practice Software Testing Toolshop application and the selected API contract. Its objectives are to:

- verify observable behavior against the stable requirements in [SRS v1.2](01-srs.md);
- check the selected API subset against the checked-in [OpenAPI document](evidence/openapi.json), without treating the document as proof of deployed API behavior;
- prioritize work by documented requirement priority and explicit risk;
- keep state-changing tests safe, isolated, traceable, and supported by project-owned data; and
- report passing, failing, blocked, and unresolved coverage without claiming evidence that was not collected.

Evidence labels in this strategy mean:

- **Observed:** recorded in the feature inventory or supplied screenshots from the normal application.
- **Documented:** specified by the checked-in OpenAPI contract or project configuration; runtime conformance is not implied.
- **Assumption:** a proposed target or planning estimate not yet confirmed by the human owner.
- **Recommendation:** a proposed testing practice.
- **[verify]:** a missing confirmation or evidence item, with the related SRS open question cited where available.

The normal Toolshop application is the source for UI behavior. The separate buggy version is reserved for defect identification and is not a source for expected behavior; its URL remains intentionally unset under `AGENTS.md`.

## 2. Scope

### 2.1 In scope

- **Customer UI:** Authentication (`FR-AUTH-001–034`), Product Catalogue (`FR-CAT-001–022`), Product Details (`FR-PROD-001–019`), Cart and Checkout (`FR-CHECK-001–035`), Customer Account (`FR-ACCOUNT-001–007`), and Contact (`FR-CONTACT-001–011`). Verify only the specific outcomes defined in the SRS; a recorded control does not imply an unrecorded action result.
- **Selected API contract:** `API-001–017`, corresponding to the operations and schema facts in SRS §4 and `docs/04-interfaces.md`. This is a selected customer-facing subset, not all 81 OpenAPI operations.
- **Non-functional targets:** NFR-001–011 are candidates in the SRS and remain `[verify]` assumptions. They are included as conditional planning items, not currently approved release gates.
- **Quality process:** traceability, risk-based prioritization, environment readiness, test-data safety, regression selection, and reporting.

### 2.2 Out of scope or conditional

- Administrative UI and undocumented API operations, including operations outside SRS API-001–017.
- Confirming that the UI calls a particular API operation. UI/API mapping remains `[verify]` (including OQ-API-01 and interface notes).
- Purchase, payment, invoice creation from checkout, and successful guest checkout outcomes until their expected results and safe test method are verified (`OQ-CHECK-06`, `OQ-CHECK-10`, `OQ-SCOPE-01`). A documented `POST /invoices/guest` response is not evidence of payment or purchase completion.
- Google sign-in and other external identity/provider behavior until boundary and result are established (`OQ-AUTH-05`, `OQ-SCOPE-01`).
- Full WCAG conformance, production security certification, capacity certification, or availability certification. SRS NFR targets and their measurement conditions require human confirmation first.
- Destructive cleanup using cart deletion or other mutations until ownership, authorization, effects, environment, and cleanup suitability have been verified and the human approves the operation and plan (ADR-0002).

## 3. Test levels and test mix

Use JavaScript and the existing Playwright Test framework, consistent with ADR-0001 and `AGENTS.md`. The repository currently has a starter example targeting `playwright.dev`; it does not yet have Toolshop-specific tests, fixtures, Page Objects, API helpers, or data factories. The mix below describes planned coverage, not existing coverage or counts.

| Level/type | Planned use and rationale | Evidence boundary / conditions |
|---|---|---|
| UI functional | Verify named pages, controls, exact validation messages, evidence-backed navigation, and selected observed outcomes. Prioritize P1 requirements and requirements included in NFR-005's proposed bounded smoke set. | Use normal application and SRS acceptance criteria. Unverified actions remain exploratory until the SRS is clarified. |
| Static API specification checks | Compare API-001–017 acceptance statements with the checked-in OpenAPI document. The oracle is the SRS requirement: pass when the specified operation, field, type, security declaration, or response declaration is present as required; otherwise report a specification discrepancy. | This checks the document only. It does not establish deployed API behavior, UI integration, or runtime conformance. Preserve limitations in OQ-API-02 and OQ-API-03. |
| Runtime API contract tests | Where authorized and feasible, send requests to the approved API target and compare only documented runtime response facts with the OpenAPI contract and SRS API criteria. | Requires confirmed target/version, connectivity, approved project-owned credentials/data where needed, safe state/cleanup, and an oracle supported by the contract. Runtime availability and conformance remain `[verify]`; no runtime tests are claimed as run. |
| Authentication and authorization | Check the documented API security declarations and `401` response declarations for API-003, API-013, API-014, and API-016. Plan positive authenticated and negative no-token scenarios for these operations when runtime testing is approved. Cover evidence-backed UI login and validation requirements separately. | Static checks establish only what OpenAPI declares. Runtime checks require an approved environment and project-owned account/token. Do not infer security requirements for operations without a security declaration, and do not assume a listed `401` defines authorization policy (including API-012). |
| Integration discovery | Investigate selected UI/API relationships only where a controlled, approved UI action and runtime evidence can be captured. | Report as discovery until mapping is supported; do not attribute a UI result to an API operation by proximity. OQ-API-01 is a named example. |
| End-to-end | Cover a customer journey only when each transition has a documented or human-verified oracle and safe project-owned state. Separate guest and authenticated scenarios. | Successful registration and purchase outcomes are unresolved (`OQ-AUTH-04`, `OQ-CHECK-06`, `OQ-CHECK-10`); do not define success expectations from API contracts alone. |
| Negative and boundary | Check SRS-defined empty-field messages, observed password examples, and the Combination Pliers quantity range/maximum behavior. Explore API invalid-input cases when useful. | API probes without a documented expected status/body are exploratory, not pass/fail contract cases. Other password combinations and catalogue edge cases remain `[verify]`. |
| Smoke and regression | Smoke is the explicitly bounded P1 set described by NFR-005. Regression runs all implemented, traceable checks selected for the change area, with P1 checks first. | The NFR-005 browser/version target is `[verify]`; do not report conformance until the owner confirms supported versions and the suite exists. |
| Cross-browser | Run the bounded browser smoke checks in the configured Chromium, Firefox, and WebKit projects. | These project names are confirmed in `playwright.config.js`; supported versions and target compatibility remain `[verify]` under OQ-NFR-04. |
| Accessibility | If the human confirms NFR-006's method and target, run the agreed automated checks and keyboard checks for the smoke controls. | No accessibility dependency or scan is currently established. Automated findings and keyboard checks do not prove full WCAG 2.2 AA conformance. |
| Performance, reliability, security, availability, recovery, capacity, and data durability/retention | Consider only after the owner confirms applicable NFR targets, approved endpoints/data, environment, tool/method, observation period, and authorization. | NFR-001–004 and NFR-007–011 are `[verify]`; detailed measurement design is absent or partial in the compliance review. In particular, NFR-009 and OQ-NFR-08 require a human-confirmed retention target and an approved non-production environment/data lifecycle before any 30-day retrieval sampling can be planned or run. No retention guarantee or current behavior is asserted; no new tooling or infrastructure is implied. |

### 3.1 Requirement coverage and B1 selection

B1 must account for every P1 SRS requirement. For each P1 ID, the B1 traceability record must identify a planned test and its observable oracle, or mark the requirement blocked/unverified with a specific reason and evidence/prerequisite needed. This planning record is distinct from execution results. The NFR-005 bounded smoke suite is a selected smoke subset and must not be presented as complete P1 requirement coverage. The A9 design assessment found 96 P1 requirements and substantial partial/missing design coverage; B1 should make those gaps explicit rather than infer an oracle from design traceability alone.

For P2 and P3 requirements, B1 should likewise account for every ID. Select tests using customer impact, change exposure, related risks/open questions, and whether a supported oracle and safe test data exist. A requirement that is not selected for a test must be recorded as deferred with a reason and a reconsideration trigger (for example, relevant change, resolved OQ, or newly available safe environment). SRS requirement priority remains unchanged. Test execution priority is a separate ordering decision that may account for risk, dependencies, environment readiness, and test-data safety; a risk priority does not upgrade or downgrade an SRS priority.

No percentage or total test-count target is set here. Detailed test counts belong to B1 case-design work after the requirements and safe prerequisites are resolved.

## 4. Execution approach and safeguards

### 4.1 UI and API

- UI expectations come from SRS acceptance criteria and the normal-app evidence listed there. Do not use the buggy application to define expected behavior.
- API contract expectations come from SRS API requirements and the checked-in OpenAPI. A documented response code does not establish an authorization policy or live result. Several error responses lack schemas, and `GET /carts/{cartId}` documents only `id` (OQ-API-02/03).
- Keep API authentication and browser session strategies separate until their acquisition and lifecycle are independently supported. Do not assume a UI-to-API mapping or a shared token/session fixture.
- Use accessible Playwright locators and web-first assertions per `AGENTS.md`. Keep tests independent and avoid fixed sleeps. No new framework, dependency, browser project, CI behavior, or configuration change is part of this strategy.

### 4.2 Test data, identity, and state changes

- Use only project-owned accounts and data in a human-approved test environment. Confirm ownership, isolation, permitted operations, and cleanup before state-changing work.
- Keep guest and authenticated contexts distinct; do not share mutable account state across tests by default.
- Keep credentials, tokens, cookies, and storage state out of source, logs, reports, screenshots, and test output. Use the owner-approved secret mechanism once selected; no such fixture/provider is assumed to exist.
- Treat timeout/lost-response outcomes for mutations as unknown. Do not retry a potentially non-idempotent mutation until its prior outcome is safely determined.
- Treat environment setup/readiness failure as blocked/environmental, not as a product pass or defect. Stop before further mutations when safety or prior outcome is unclear.
- Do not use API-002 registration as automatic account provisioning until OQ-AUTH-04 and the account lifecycle are resolved. Do not use either documented cart deletion operation for cleanup without the approvals and evidence required by ADR-0002.

### 4.3 Browser and environment

The configured Playwright projects are Chromium, Firefox, and WebKit. Their supported versions, browser compatibility policy, CI-installed versions, and approved Toolshop/API test environment must be confirmed before runtime claims (`OQ-NFR-04`, `OQ-SCOPE-01`). The repository includes a Playwright GitHub Actions workflow, but this strategy does not assume that the workflow has been executed or that its environment has approved Toolshop credentials/data. Use the normal application for UI requirements; use the API server only for approved contract/runtime work. Do not target the buggy application for expected behavior.

## 5. Risk assessment

### 5.1 Scales and priority derivation

Impact estimates the consequence to customer behavior, requirement confidence, or test-data safety if the risk occurs. Likelihood estimates how likely the risk is to affect this project's verification, not the probability of a production defect.

| Score | Impact | Likelihood |
|---|---|---|
| 1 | Low: localized test/reporting effect with limited consequence to an in-scope customer requirement. | Low: evidence or controls make occurrence less likely, though it is not impossible. |
| 2 | Medium: a meaningful requirement area or a set of tests may be blocked, misleading, or require rework. | Medium: plausible given current evidence or a known unresolved condition. |
| 3 | High: a P1 customer requirement, purchase/authentication confidence, or real-user data safety may be materially affected. | High: current evidence directly shows the gap or the condition is a likely blocker to the planned verification. |

Calculate **risk score = impact × likelihood**. Assign **P1** for scores 6–9, **P2** for 3–4, and **P3** for 1–2. These are strategy-level planning estimates, not measured incident rates. `[verify]` identifies the evidence needed to revise an estimate.

### 5.2 Toolshop-specific risks

| ID and risk | Evidence status and basis | Impact | Likelihood | Score → priority | SRS trace | Mitigation and testing response |
|---|---|---:|---:|---|---|---|
| R-01 — Expected outcomes for successful guest checkout, payment, and order confirmation are not established, so an E2E pass oracle cannot yet be defined. | Observed checkout screens and payment controls; SRS OQ-CHECK-06/10 explicitly unresolved. No successful purchase evidence. | 3 — P1 journey outcome and purchase confidence are materially affected. | 3 — the unresolved oracle currently blocks reliable purchase E2E planning. | 9 → P1 | FR-CHECK-001–035; API-015; OQ-CHECK-06, OQ-CHECK-10 | Keep purchase success out of pass/fail E2E scope until normal-app behavior and safe test data are confirmed. Verify only documented UI states and API contract facts meanwhile. |
| R-02 — The observed password minimum and displayed message conflict, creating a risk of treating a possible defect or unresolved rule as the expected result. | Human-supplied A7 observations and screenshots: six characters did not proceed, eight characters cleared the message, while copy says six; SRS calls this a possible defect. | 3 — authentication and registration policy confidence are materially affected. | 2 — the mismatch is observed, and a wrong oracle is plausible unless policy and copy are kept separate. | 6 → P1 | FR-AUTH-020, FR-AUTH-021, FR-AUTH-028; OQ-AUTH-01–03 | Preserve exact observed-message checks separately from policy checks. Do not broaden to unverified character combinations; route the mismatch through separate human defect review. |
| R-03 — Registration success and account lifecycle are unknown, risking unusable or untracked accounts in authenticated tests. | SRS OQ-AUTH-04; ADR-0002 explicitly rejects assuming API-002 provisions usable test accounts. | 3 — account provisioning can block authenticated customer requirement coverage. | 2 — success and lifecycle are unresolved and no approved provisioning path is established. | 6 → P1 | FR-AUTH-008–024, FR-AUTH-028; API-002; OQ-AUTH-04 | Require owner-approved project account/data and lifecycle before authenticated state changes. Keep registration as UI/contract checks only until its outcome and cleanup are verified. FR-AUTH-029–030 are downstream login outcomes, not registration requirements; their test account prerequisite must be handled separately under API-001/UI login planning. |
| R-04 — Ownership, authorization, and cleanup behavior for mutable cart/account data are not established; a mistaken mutation could affect non-project data. | ADR-0002; OpenAPI documents deletion operations but does not establish ownership/runtime authorization; OQ-SCOPE-01. ADR-0002 safeguards are accepted policy, but no approved runtime environment or cleanup operation is established. | 3 — an unsafe mutation could affect data outside the project. | 2 — before mitigations, ownership and authorization are unknown and no approved test environment is established; a state-changing operation could therefore affect non-project data. | 6 → P1 | FR-CHECK-003–006; API-009–013, API-015; OQ-SCOPE-01 | Confirm approved environment, project ownership, isolation, permitted actions, and cleanup before mutation. Do not call cart deletion for cleanup absent the explicit ADR-0002 prerequisites and approval. |
| R-05 — OpenAPI security declarations and listed error statuses do not fully define runtime access or some error bodies, so over-assertion can misclassify results. | Documented contract fact: selected operations vary in security declarations; OQ-API-03 notes missing error schemas. Runtime behavior is unverified. | 2 — the effect is incorrect assertions or blocked API cases across part of the subset, not loss of the whole API scope. | 3 — the specification gaps are directly present and affect oracle design now. | 6 → P1 | API-003, API-012–016; OQ-API-03 | Assert only properties/statuses required by the SRS/OpenAPI. Treat unspecified error-body and authorization behavior as `[verify]` or exploratory; seek API-owner clarification before adding an oracle. |
| R-06 — Cart response schema does not specify item, quantity, price, or total fields, so API assertions cannot validate the UI's full cart state. | Documented OpenAPI fact and SRS OQ-API-02; no complete response schema is supplied. | 2 — cart API response coverage is limited, but UI checks remain independently possible. | 2 — the schema is incomplete and no clarification is recorded. | 4 → P2 | API-010; FR-CHECK-001–006; OQ-API-02 | Restrict API-010 contract assertions to documented `id`; verify cart UI from UI requirements. Request an authoritative schema before expanding response assertions. |
| R-07 — Browser projects exist but supported versions and the target compatibility policy are unresolved, risking a false cross-browser conformance claim. | Configured Chromium/Firefox/WebKit projects are confirmed; SRS OQ-NFR-04 and ADR-0001 leave versions/policy open. | 2 — compatibility claims could be unsupported for the configured suite. | 2 — the project has three configured engines, but the supported matrix is unresolved. | 4 → P2 | NFR-005; OQ-NFR-04 | Confirm supported versions and execution environment. Report actual configured/run versions and outcomes; do not claim NFR-005 until its bounded suite and matrix are approved and run. |
| R-08 — UI-to-API mappings are not established, so failures cannot safely be attributed to selected API operations or used as contract evidence. | Architecture and interfaces mark mappings `[verify]`; SRS OQ-API-01 specifically names contact submission. | 2 — integration attribution is limited, while UI and API requirements can still be tested separately. | 2 — mapping uncertainty is documented for multiple subject areas. | 4 → P2 | API-001–017; FR-AUTH-029–034; FR-CAT-001; FR-PROD-014–015; FR-CHECK-003–006, FR-CHECK-015–035; FR-ACCOUNT-001–007; FR-CONTACT-001–011; OQ-API-01 | Keep UI and API suites independently traceable. Perform integration discovery only with controlled runtime evidence and do not infer a mapping from similar feature names. Co-listed UI/API IDs identify the scope affected by mapping uncertainty, not asserted one-to-one mappings. |
| R-09 — Proposed NFR thresholds may be mistaken for approved acceptance criteria, producing unsupported release claims or infeasible test gates. | SRS marks NFR-001–011 `[verify]`; compliance review finds performance, availability, reliability, TLS, accessibility and capacity design absent or partial. | 2 — unapproved targets could create unsupported pass/fail claims or block planned testing. | 2 — the targets are explicitly proposed and lack human confirmation. | 4 → P2 | NFR-001–011; OQ-NFR-01–10 | Identify all such targets as conditional; require owner confirmation of scope, baseline, method, environment, and target before execution or release use. |

Risk scores are **inherent planning estimates before the mitigations in this strategy are applied**. Likelihood considers current documented evidence and accepted policy, but does not assume future environment gates, account provisioning, or cleanup controls have been implemented. The concise rationales in each row explain the ratings. Reassess scores when prerequisites or evidence change. These estimates are not risk acceptances or waivers.

## 6. Entry, exit, suspension, and resumption criteria

These are proposed gates for planned test execution. They do not assert current readiness. NFR targets remain conditional until the human confirms them.

### 6.1 Entry criteria

Start a planned test run only when all applicable conditions are true:

1. Every planned check cites an existing SRS requirement ID, or is explicitly labeled exploratory and cites the related SRS open question.
2. The target is the normal Toolshop application or the documented API environment authorized for the run; target URLs and environment ownership are confirmed. If readiness cannot be established, classify the run as blocked before product assertions or mutations.
3. For any state-changing scenario, the human has confirmed project ownership, approved environment, isolation, permitted action, and cleanup plan. Otherwise do not execute that scenario.
4. Authentication prerequisites are known and safe: guest tests use guest context; authenticated UI and API tests use separately grounded methods; credentials/session material use an approved secret mechanism and are absent from logs/reports/screenshots/output.
5. The expected result is supported by an SRS criterion or documented OpenAPI fact. Where the result is `[verify]`, execute only as labeled exploratory work and do not mark it as satisfying the unresolved requirement.
6. For a cross-browser claim, approved browser versions and the matching execution environment are confirmed. A configured project name alone does not meet this criterion.
7. For any NFR test, its target and measurement prerequisites are human-confirmed before the test is treated as a gate.

### 6.2 Test-cycle completion and reporting criteria

Close a test cycle as **execution complete** only when all of these reporting conditions are true:

1. Every test selected for the run has a recorded outcome: passed, failed, blocked/environmental, or not run with a reason; each outcome links to its SRS ID(s).
2. Every failure is classified from collected evidence as an application assertion failure, test/automation issue, or environmental/blocking issue; unknown classification remains unresolved rather than asserted as a product defect.
3. No state-changing operation with an unknown prior outcome is automatically repeated; the run is stopped for safe reconciliation or human/API-owner guidance.
4. The report lists requirement coverage, open `[verify]` items encountered, browser/version and environment actually used, and any safety/data limitations. It makes no claim beyond the evidence collected.
5. A test selected as an NFR measurement has its run result reported against the previously human-confirmed target and method. Unconfirmed NFRs are reported as not assessed, not passed.

These conditions establish that the planned cycle has been reported; they do **not** establish product quality or release readiness. A cycle may be complete while results remain failed, blocked, or unresolved, provided those outcomes are visible in the report.

### 6.3 Quality and release-readiness assessment

Do not describe the product as release-ready solely because a test cycle is complete. For a positive quality/readiness assessment against this strategy:

1. Every P1 requirement is accounted for in the B1 traceability record as required in §3.1; any P1 requirement without a passed test and supported observable oracle is reported as a coverage gap.
2. Every P1 smoke check in the confirmed NFR-005 suite passes in each approved browser/version. A failed or blocked P1 smoke check means readiness against this criterion is **not demonstrated** until resolved and rerun; logging it does not convert it to a pass.
3. Any additional human-confirmed NFR selected as a quality gate meets its approved target and measurement method. Unconfirmed targets are not assessed and cannot be claimed as passed.
4. P2/P3 deferrals and all failed, blocked, or unresolved items are listed with reasons as described in §3.1 and §7. This strategy does not set a universal release policy or authorize waivers; the human owner makes the product/release decision.

### 6.4 Suspension and resumption

Suspend the affected suite before continuing when the target is unavailable or ambiguous, test data ownership or isolation is uncertain, credentials/session data may be exposed, a mutation outcome is unknown, a state-changing test may affect non-project data, or the expected behavior lacks a safe oracle.

Resume only after the specific blocker has been documented and resolved, environment readiness has been re-established, test state has been safely reconciled, and all applicable entry criteria pass again. Do not resume a mutation by retrying it solely because its response was lost.

## 7. Deliverables and reporting

- Traceable test cases and Playwright implementation are later-task deliverables; none are claimed to exist from this strategy draft.
- Test run reports should identify run date, target/environment, actual browser/version, test/requirement IDs, result, evidence location where collected, and blocked/unresolved reasons. Remove or redact credentials and session material.
- Defect reports should state observed result, expected result source, reproduction evidence, and confidence. Keep a possible defect distinct from a confirmed defect; use the normal application as the expected-behavior source.
- Coverage summaries should distinguish requirements with passing checks, failing checks, blocked/not-run checks, and no implemented check. Contract design coverage is not runtime API coverage; UI coverage does not prove API mapping.
- B1 coverage records should account for every P1/P2/P3 requirement, using planned test/oracle or a reasoned blocked/deferred status. Do not equate the bounded NFR-005 smoke subset with total P1 coverage.
- Review state: this is v2 with accepted STRATEGY-R1 corrections applied. No application/runtime verification or test execution is claimed.

## 8. Traceability and unresolved items

The primary trace is from each planned test, smoke journey, risk, and reported gap to existing IDs in `docs/01-srs.md`. Use the SRS IDs without renaming or inventing requirements. Where the strategy identifies a risk spanning requirements, list the relevant IDs in the risk row. For unresolved behavior, cite the associated OQ and keep `[verify]` visible. Do not infer physical data structures or implementation details from the conceptual model.

Key dependencies that remain `[verify]` include:

- approved UI/API environments, ownership and readiness, identity provisioning, and test-data lifecycle (`OQ-SCOPE-01`, `OQ-AUTH-04`);
- successful registration, successful purchase/payment, and specific checkout transitions (`OQ-AUTH-04`, `OQ-CHECK-03–10`);
- UI/API mapping and full cart/error contract details (`OQ-API-01–03`);
- supported browser/version matrix (`OQ-NFR-04`); and
- all proposed NFR targets and their methods/baselines (`OQ-NFR-01–10`).

The A7 SRS summary notes that the two OQ-CAT-01 screenshot filenames appear swapped relative to their content. Preserve that caveat when using the evidence; do not silently rename or reinterpret the files.

## References

- [Project instructions](../AGENTS.md)
- [SRS v1.2](01-srs.md)
- [Architecture and QA testability](02-architecture.md)
- [Data model and test ideas](03-data-model.md)
- [Interface specifications and contract proposals](04-interfaces.md)
- [ADR-0001 — Retain Playwright Test](05-adr/0001-framework.md)
- [ADR-0002 — Test Data Ownership and Authentication Safeguards](05-adr/0002-test-data-and-auth.md)
- [Design compliance review](06-compliance-review.md)
- [Feature inventory](evidence/feature-inventory.md)
- [Checked-in OpenAPI contract](evidence/openapi.json)
- [Playwright configuration](../playwright.config.js) and [package manifest](../package.json)
