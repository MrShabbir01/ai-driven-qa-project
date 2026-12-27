Implement B10: Requirements Traceability Matrix.

Deliverable: `docs/13-traceability.md`

Use the existing B10 inspection findings and verify them against the current repository files before writing.

### Objective
Create a complete traceability chain:

SRS Requirement → Acceptance Scenario → Test Case → Automated Test → Execution Status

### Requirements

1. Include every SRS requirement (FR, API, and NFR), with its ID and priority.
2. Trace 100% of P1 requirements in the matrix. This means every P1 must be represented, not that every P1 must have complete automation coverage.
3. Link each requirement to its existing acceptance scenarios, test cases, and automated tests wherever evidence exists.
4. Mark missing links explicitly. Do not invent mappings or imply coverage where none exists.
5. Show execution status accurately:
   - Passed
   - Failed
   - Blocked
   - Not run
   - Not automated
6. Count API static OpenAPI contract tests and runtime API tests together as API automation. Do not report them as separate coverage categories.
7. Distinguish test-case design coverage from automation coverage.
8. Include a summary of coverage and identify gaps, blocked cases, and requirements without automated tests.
9. Include relevant defect references from B9 where a requirement mapping is supported.
10. Record the evidence sources used for the matrix.

### Important constraints
- Do not create or modify automated tests.
- Do not change SRS, acceptance criteria, test cases, ADRs, or existing execution evidence.
- Do not change Playwright configuration or dependencies.
- Do not modify existing traceability records; create the B10 deliverable separately.
- Preserve existing repository changes and untracked files.
- Do not invent execution results or mark failed/blocked tests as passed.
- Do not commit or push.

### Validation
Before finishing:
- Verify every SRS requirement appears in the matrix.
- Verify every P1 requirement is represented.
- Check mappings against actual files and test names.
- Recalculate coverage using unique requirement IDs, not raw test counts.
- Confirm summary figures agree with the detailed matrix.

Update `docs/00-ai-usage-log.md` with the B10 work, following the existing format.

At the end, report:
1. Files created or modified.
2. Total requirements and P1 requirements traced.
3. Acceptance scenario, test-case, and automation coverage.
4. Requirements with missing links or blocked status.
5. Any mapping uncertainties.
6. Validation performed.

Do not commit or push.