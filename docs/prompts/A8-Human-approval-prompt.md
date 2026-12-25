We are now executing Task A8: Architecture Decision Records.

The planning and independent review phases are complete. The human has explicitly approved both proposed architectural decisions.

Your task is to create the two ADR documents and update the required AI evidence logs.

## 1. Human-approved decisions

### ADR-0001 — Framework Decision

**Accepted decision:** Retain Playwright Test as the project's automation framework.

The ADR must preserve the framework alternatives considered during planning, including:
- Playwright Test
- Cypress
- WebdriverIO

Document the comparison, advantages, limitations, migration implications, and Toolshop project fit.

Clearly mark Playwright Test as the human-approved option. The other options must remain documented as considered but not selected.

### ADR-0002 — Test Data and Authentication Strategy

**Accepted decision:** Establish test data ownership, isolation, and authentication practices before implementing state-changing automation.

This decision establishes the principles and safeguards required before implementing automation that changes server-side application data.

Preserve the proposed strategy and alternatives from the approved A8 planning material. Clearly distinguish:
- Accepted principles.
- Deferred implementation choices.
- Runtime behaviours that remain unverified.
- Risks and follow-up evidence required.

Do not interpret this decision as approval to implement state-changing tests immediately.

## 2. Required source material

Before writing, inspect the repository and use the latest A8 planning and review material available in this conversation.

Use these sources:
- `AGENTS.md`
- `docs/01-srs.md` (current v1.2)
- `docs/02-architecture.md`
- `docs/03-data-model.md`
- `docs/04-interfaces.md`
- `docs/00-ai-usage-log.md`
- `docs/00-ai-review-log.md`
- `package.json` and lockfile
- `playwright.config.js`
- `.github/workflows/`
- Relevant API specification and project evidence already available in the repository.

Use the latest A8 planning version (V6) and the A8 independent review report as the basis for the ADR content. The user-approved decisions in this prompt take precedence over any earlier proposed status.

The full project guideline is maintained outside the repository. Do not create or copy it into the repository. Follow the relevant A8 acceptance criteria provided in this prompt.

## 3. Create these files

Create:

1. `docs/05-adr/0001-framework.md`
2. `docs/05-adr/0002-test-data-and-auth.md`

Use the existing ADR template or repository conventions if available.

Each ADR should include:

- ADR number and title
- Status: **Accepted**
- Date
- Context and problem statement
- Decision drivers
- Options considered
- Comparison and trade-offs
- Human-approved decision
- Rationale
- Positive and negative consequences
- Risks and mitigations
- Unresolved questions and verification requirements
- References to relevant project documents and evidence

Preserve the actual official documentation URLs used in A8 V6. Do not replace working links with generic descriptions or invented URLs.

## 4. Important content constraints

For ADR-0001:
- Explain why retaining Playwright Test is appropriate for the existing JavaScript/Node.js project.
- Consider the existing Playwright dependency, configured browser projects, and GitHub Actions workflow.
- Keep the comparison fair and evidence-based.
- Do not claim that the current project already has a complete Toolshop automation framework. The repository still has only its starter test at this stage.
- Do not make unapproved dependency, configuration, browser, or CI changes.

For ADR-0002:
- Preserve the distinction between test data ownership and test data isolation.
- Document the principle of using only authorized, project-owned test accounts and data for state-changing operations.
- Document the need for independent test data and browser contexts where appropriate.
- Explain why shared mutable server-side state may require additional isolation or controlled execution.
- Separate UI authentication testing from API authentication testing.
- Do not assume that the API token response proves how the browser stores or refreshes authentication state.
- Do not assume that `storageState` is the chosen authentication implementation.
- Preserve unresolved questions around session behaviour, account ownership, cleanup, guest checkout, and environment availability.
- Document the `deleteCart` operation separately from API-012 (`deleteProductFromCart`). Its authorization, ownership, runtime behaviour, and suitability for cleanup remain unverified. Do not approve its use for cleanup without evidence.
- Clearly state that unavailable or unstable environments should be reported as blocked/environmental conditions, not automatically treated as application defects.
- Do not automatically retry non-idempotent mutations when the previous outcome is unknown.

## 5. Update AI evidence logs

Update `docs/00-ai-usage-log.md` with the A8 ADR creation task.

Follow the existing format and record:
- Task: A8
- Tool and model: Codex CLI and the actual model information available to you. Do not invent a model name.
- Prompt file: use the actual saved prompt path if it exists; otherwise accurately describe the prompt source.
- What AI produced: both ADR documents and any supporting updates.
- What the human changed/decided: the two explicit approvals recorded above.
- Estimated time saved: leave for human input if you cannot reliably estimate it.

Update `docs/00-ai-review-log.md` only as appropriate for this task.

Preserve the A8 independent review findings and their recorded human decisions. Do not erase, rewrite, or misrepresent previous review history.

Do not invent review findings or claim that the user rejected an option unless the decision is supported by the recorded conversation or project evidence.

## 6. Validation

After creating the documents:

- Confirm both ADR files exist.
- Confirm both statuses are Accepted.
- Confirm the three framework options are documented in ADR-0001.
- Confirm the human-approved decisions are unambiguous.
- Confirm deferred decisions and unresolved verification items remain visible in ADR-0002.
- Confirm all references and links are valid as written.
- Check that the two ADRs agree with the current SRS, architecture, data model, and interface documents.
- Check that no unsupported runtime behaviour is presented as fact.
- Run `git diff --check`.
- Review the final diff for accidental unrelated changes.

## 7. Scope restrictions

This task is documentation only.

Do NOT:
- Implement Playwright tests.
- Create Page Objects, fixtures, API clients, or authentication helpers.
- Change `package.json` or the lockfile.
- Change `playwright.config.js`.
- Change GitHub Actions workflows.
- Install or modify skills.
- Change the SRS, architecture, data model, or interface documents.
- Commit or push changes.

If any source information is missing or contradictory, preserve the uncertainty and report it instead of inventing a resolution.

## 8. Final report

When finished, report:

1. Files created and updated.
2. Summary of each accepted ADR.
3. Options considered and why the alternatives were not selected.
4. Unresolved questions retained.
5. Validation results.
6. Any deviations from the approved plan.
7. Exact files and changes that require human review before committing.

Do not commit. Wait for human review and approval of the completed documents.