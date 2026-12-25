You are acting as an independent Senior QA Engineer reviewing the B3 test case deliverable for the AI-ASSISTED-TESTING project.

This is B4 — Independent Test Case Review (TC-R1).

## Objective

Conduct a critical, evidence-based review of:

`docs/10-test-cases.csv`

Identify at least 10 actionable findings where the test cases contain quality, coverage, traceability, design-technique, or execution-readiness problems.

Your job is to review the deliverable independently. Do not defend the original test-case design or assume it is correct because it was generated in an earlier task.

## Required source files

Read the relevant repository sources before reviewing:

- `AGENTS.md`
- `docs/01-srs.md`
- `docs/08-test-plan.md`
- `docs/09-acceptance/` — all relevant B2 feature files
- `docs/09-acceptance/traceability.md`
- `docs/10-test-cases.csv`
- `docs/07-qa-strategy.md`
- `docs/05-adr/0001-framework.md`
- `docs/05-adr/0002-test-data-and-auth.md`
- Relevant evidence files referenced by the SRS or test cases.

Use the actual source content as the basis for every finding. Do not invent application behaviour, requirements, messages, limits, API responses, or evidence.

If a required source is missing or cannot be inspected, report that limitation. Do not silently substitute assumptions.

## Review areas

Review the CSV across these areas:

1. **Duplicates and independence**
   - Duplicate or near-duplicate test cases.
   - Cases that differ only superficially without testing a distinct behaviour.
   - Cases that combine multiple independently assertable behaviours unnecessarily.

2. **Requirement traceability**
   - Incorrect, missing, or unsupported SRS IDs.
   - Incorrect priorities compared with the SRS.
   - Test cases that do not actually verify the requirement they reference.
   - Requirements represented only by coverage records where a supported test case could reasonably exist.

3. **Positive and negative coverage**
   - Missing negative scenarios.
   - Missing boundary conditions.
   - Important requirement behaviour not represented by an appropriate test case.
   - Unsupported or unnecessary scenarios.

4. **Expected-result quality**
   - Vague, subjective, or non-verifiable expected results.
   - Expected results that do not establish a clear pass/fail outcome.
   - Expected results that assume behaviour not supported by the SRS or evidence.
   - Missing assertions or observable evidence.

5. **Test design techniques**
   - Incorrect application of Equivalence Partitioning.
   - Incorrect or incomplete Boundary Value Analysis.
   - Missing or incorrectly constructed Decision Table cases.
   - Incorrect State Transition coverage.
   - Technique labels that do not match the actual test design.

6. **Test execution clarity**
   - Missing or ambiguous preconditions.
   - Steps that are incomplete, ambiguous, or not reproducible.
   - Missing or unclear test data.
   - Cases that depend on an unstated account, product, cart, or application state.
   - Cases that cannot be executed independently or reliably.

7. **Coverage-record classification**
   - Coverage records incorrectly labelled as designed test cases.
   - Designed test cases incorrectly classified as coverage records.
   - Unresolved questions or conditional requirements presented as verified behaviour.
   - API and NFR requirements treated as approved executable cases without sufficient evidence or approval.

8. **CSV integrity**
   - Incorrect column structure or missing values.
   - Invalid IDs, inconsistent record types, malformed records, or duplicate identifiers.
   - Incorrect readiness or review-status classifications.

## Important project-specific constraints

- Preserve the distinction between a genuine designed test case and a coverage-only record.
- A genuine test case must have specific preconditions, reproducible steps, appropriate test data, and a definitive expected result supported by the sources.
- Do not count coverage-only records as genuine test cases.
- Preserve exact SRS IDs and priorities.
- Do not assume that the two Combination Pliers routes represent the same product:
  - `/product/01MAF492C9PH2PM2R6V3N749TP`
  - `/product/01MAF7PY7D2MRRG7W0KAZJ9MQT`
- Do not treat static OpenAPI documentation inspection as runtime API testing.
- Keep unresolved `[verify]` items and open questions distinct from approved behaviour.
- Do not invent test data, expected messages, limits, or application states.

## Finding format

For every finding, provide:

- Finding ID: TC-R1-01, TC-R1-02, etc.
- Category
- Severity: Critical / High / Medium / Low
- Affected Test Case ID(s) or Coverage Record ID(s)
- Related SRS ID(s)
- Exact evidence: quote or identify the relevant CSV content and source location.
- Problem: explain precisely what is wrong or missing.
- Impact: explain the risk to test effectiveness, reliability, or traceability.
- Recommended correction: propose a specific, evidence-supported correction.
- Confidence: High / Medium / Low.

Prioritize substantive findings. Do not create artificial findings merely to reach 10. If fewer than 10 genuine findings are supported, report the actual number and explain why.

## Output structure

Produce a review report with:

1. Review scope and source files inspected.
2. Review limitations and unavailable evidence.
3. Overall assessment of the test-case deliverable.
4. Structural and quantitative checks:
   - Total CSV records.
   - Genuine designed test cases.
   - Coverage-only records.
   - Execution-ready designed test cases.
   - Unique SRS IDs represented.
   - Duplicate test-case definitions or identifiers.
   - Technique distribution.
   - Any schema or data-integrity problems.
5. Detailed findings in the required format.
6. Findings summary grouped by severity and category.
7. Important risks that are not individual findings.
8. Final recommendation: Accept as-is, Accept after corrections, or Rework required.

## Strict boundaries

- Do not edit, create, rename, or delete any repository files.
- Do not update `docs/00-ai-review-log.md` or `docs/00-ai-usage-log.md`.
- Do not modify the CSV or any source documents.
- Do not implement corrections.
- Do not run application tests or change code, dependencies, or configuration.
- Do not commit or push.
- Do not claim a check was performed unless you actually performed it.

At the end, provide the review so it can be changed / updated in interactive  . i will provide the reasoning for accepting or rejecting the findings .  update them in 00-ai-review-log.md