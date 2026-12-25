We are completing A10: QA Strategy.

The initial AI-generated QA strategy has been independently reviewed. The eight findings and human decisions are provided below.

1. Human decisions

All eight findings are Accepted.

Update docs/00-ai-review-log.md with the decisions and meaningful reasons. Preserve the existing review history and do not overwrite or remove previous review rounds.

Record the review round as STRATEGY-R1.

2. Findings and required corrections

STRATEGY-R1-001 — Medium — API contract test oracle

The strategy does not clearly distinguish static OpenAPI specification checks from runtime API contract tests.

Correction:

Distinguish static checks against the OpenAPI specification from runtime API testing.

Explain the expected oracle for each.

Identify runtime prerequisites and limitations.

Do not imply that runtime API behaviour has been verified where it has not.

STRATEGY-R1-002 — Medium — P1 requirements and B1 traceability

The strategy identifies P1 requirements but does not operationalize how B1 will cover them.

Correction:

State that B1 must account for every P1 SRS requirement.

Each P1 requirement should be mapped to a planned test, an observable oracle, or an explicit blocked/unverified status with a reason.

Do not imply that the bounded P1 smoke suite is equivalent to complete P1 requirement coverage.

Preserve the distinction between requirement priority and test execution priority.

STRATEGY-R1-003 — Medium — Risk rating rationale

The risk scores are arithmetically correct, but individual impact and likelihood ratings lack sufficient justification.

Correction:

Add a concise rationale for each risk's impact and likelihood rating.

Clarify whether the ratings represent inherent or residual risk.

Explain relevant assumptions and controls that influence the ratings.

Pay particular attention to R-04, where impact is high but likelihood is rated low. Keep the existing rating only if the rationale supports it.

STRATEGY-R1-004 — Medium — Test-cycle closure versus release readiness

The current exit criteria could allow a test cycle to close while P1 smoke tests remain failed or blocked.

Correction:

Distinguish test-cycle completion/reporting from product quality or release readiness.

Define what is required to close a test cycle.

Separately state how unresolved P1 failures and blocked P1 coverage affect a quality or release-readiness assessment.

Do not imply that closing a test cycle means the product is ready for release.

STRATEGY-R1-005 — Low — Registration requirement traceability

The R-03 registration/account lifecycle traceability range is too broad. It includes forgot-password and login requirements that are not directly registration requirements.

Correction:

Narrow the traceability references to the requirements directly related to registration and account lifecycle.

Where a related requirement is included because of a genuine dependency, explain that dependency.

Keep registration and login API mappings distinct where appropriate.

STRATEGY-R1-006 — Medium — Authentication and authorization coverage

Authentication and authorization are not explicit enough in the test mix, despite relevant API interfaces and documented bearer-security requirements.

Correction:

Add explicit authentication and authorization coverage to the test mix.

Include relevant positive and negative scenarios, such as authenticated access and unauthorized access, where supported by the SRS and API documentation.

Distinguish static checks of documented security requirements from runtime verification.

Preserve unverified status where runtime behaviour has not been established.

STRATEGY-R1-007 — Low — Durability and retention NFR coverage

The conditional NFR test mix does not clearly account for durability/retention, particularly NFR-009 and OQ-NFR-08.

Correction:

Explicitly identify durability/retention as a conditional test type.

Reference NFR-009 and OQ-NFR-08.

State the evidence, environment, or prerequisites needed before such testing can be planned or executed.

Do not invent a retention guarantee or claim that the behaviour has been verified.

STRATEGY-R1-008 — Low — P2/P3 selection and deferral

The strategy does not define how P2 and P3 requirements will be selected for testing, and risk priority could be confused with requirement priority.

Correction:

Define a practical selection and deferral rule for P2 and P3 requirements.

Explain how risk-based prioritization influences test selection without changing the original SRS requirement priorities.

Ensure that a P2/P3 requirement is not silently omitted; deferred coverage should have a documented reason.

3. Files to update

Primary:

docs/07-qa-strategy.md

Review record:

docs/00-ai-review-log.md

Activity record:

docs/00-ai-usage-log.md

Update the QA strategy as the revised human-reviewed version (v2). Preserve the initial-draft context or history where the document structure supports it, but make the current strategy clearly identifiable as the revised version.

Update the AI usage log accurately to record the A10 review and correction activity. Do not claim that work was completed if it was not.

4. Constraints

Do not modify the SRS.

Do not modify the architecture, data model, interfaces, ADRs, or design compliance review.

Do not modify tests, application code, Playwright configuration, package files, or CI workflows.

Do not introduce unverified Toolshop behaviour as fact.

Do not invent performance, security, accessibility, or retention thresholds.

Preserve existing requirement IDs, risk IDs, and evidence references unless a correction specifically requires a justified adjustment.

Do not commit changes.

5. Validation and final report

After making the changes:

Confirm all eight STRATEGY-R1 findings are recorded as Accepted, with meaningful human decision reasons.

Confirm each accepted finding has a corresponding correction in the QA strategy.

Check that all risk scores still follow the documented scoring method and priority bands.

Check that test-cycle closure is clearly distinguished from release readiness.

Check that P1 requirement coverage is distinguished from the bounded P1 smoke suite.

Check that P2/P3 selection does not change SRS requirement priorities.

Check requirement IDs, risk IDs, and cross-references for consistency.

Confirm protected files and configuration remain unchanged.

Run git diff --check.

Report:

Files changed.

Summary of each of the eight corrections.

Review-log decision status.

Validation results.

Any remaining limitations or unresolved questions.

Do not commit. Stop after reporting the results.