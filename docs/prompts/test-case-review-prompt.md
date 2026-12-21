# Prompt: Review test cases for quality and traceability

Review the supplied Toolshop test cases against the current SRS and acceptance criteria.

Inputs:
- SRS: `docs/01-srs.md` (or supplied current version).
- Acceptance criteria: [INSERT PATHS].
- Test cases: [INSERT PATH].
- Constraints: JavaScript, Playwright Test, Chromium, Firefox, WebKit.

Check:
1. Every case maps to a valid SRS requirement ID.
2. Preconditions, steps, data, and expected results are clear and executable.
3. Consider equivalence partitioning, boundary value analysis, decision tables, and state transitions where applicable.
4. Identify duplicates, gaps, ambiguous wording, unsupported assumptions, and untestable expected results.
5. Do not rely on undocumented endpoints or unverified behavior.
6. Check destructive actions, data isolation, cleanup, and determinism.
7. Check priority and test type consistency.

Do not silently rewrite or delete cases. Return findings with IDs, evidence, severity, recommended action, and affected SRS IDs. The human owner decides each finding.
