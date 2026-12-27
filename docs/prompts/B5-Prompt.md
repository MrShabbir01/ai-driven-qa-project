# B5 — Automation Framework Completion

## Role

Act as a Senior Test Automation Architect and Playwright Engineer.

Your responsibility is to assess, improve, and complete the B5 Automation Framework deliverables for the AI-Assisted Testing project.

The application under test is Toolshop.

The technology stack is:
- JavaScript (ES modules)
- Node.js 22
- npm
- Playwright Test
- Chromium, Firefox and WebKit

Follow the repository's `AGENTS.md` instructions and all approved Architecture Decision Records (ADRs).

## 1. Primary Objective

Complete the B5 Automation Framework deliverables according to the original project guideline.

B5 requires:

1. Page Objects.
2. API client.
3. Authentication setup that logs in once and provides reusable authenticated state.
4. Test data created through the API.
5. Test data cleaned up through the API.
6. Configuration loaded from `.env`.

The final implementation must be reliable, maintainable, secure, testable and traceable to project requirements.

## 2. Initial Repository Assessment

Before making changes, inspect:

- `AGENTS.md`
- `package.json`
- `playwright.config.js`
- `.env.example`
- `src/`
- `tests/`
- `docs/05-adr/`
- `docs/evidence/`
- `docs/00-ai-usage-log.md`
- `docs/00-ai-review-log.md`
- Relevant SRS and traceability documents.

Identify:

- Existing implementation.
- Completed requirements.
- Incomplete requirements.
- Runtime-verified functionality.
- Unverified assumptions.
- Known limitations.
- Existing uncommitted changes.

Do not recreate existing functionality unnecessarily.

Preserve all existing working implementations and user changes.

## 3. Page Object Requirements

Review the existing Page Objects.

Verify that:

- Each Page Object represents a clearly defined application page or area.
- Locators use accessible and stable strategies.
- Actions and page state are encapsulated appropriately.
- Assertions remain inside tests rather than Page Objects.
- Navigation and readiness handling are reliable.
- No arbitrary fixed waits are used.
- UI behaviour is based on verified application evidence.

Do not invent selectors, routes, labels or application behaviour.

## 4. API Client Requirements

Review the API client against the checked-in OpenAPI contract.

Verify:

- Correct HTTP methods and endpoints.
- Correct request and response handling.
- Authentication handling.
- Error handling.
- Configuration handling.
- No invented endpoints or request fields.
- No unnecessary retries for state-changing requests.

Keep API operations separate from UI Page Objects.

## 5. Authentication Requirements

Verify that authentication setup:

- Uses credentials from `.env`.
- Does not expose passwords or tokens.
- Logs in only when the setup workflow requires it.
- Validates successful authentication using observable evidence.
- Saves reusable Playwright storage state securely.
- Keeps authentication state out of Git.
- Does not silently treat an HTTP 200 response as proof of successful authentication.

Distinguish successful login navigation from verified user identity.

## 6. API Test-Data Lifecycle Requirements

This is a mandatory B5 deliverable.

The framework must support:

1. Creating test-owned data through approved API operations.
2. Tracking resources created by each test.
3. Preventing accidental cleanup of resources not created by that test.
4. Cleaning up test-owned resources through approved API operations.
5. Verifying cleanup independently.
6. Handling setup and teardown failures safely.
7. Avoiding automatic retries when mutation outcomes are unknown.
8. Maintaining test isolation.

### Existing ADR Restrictions

Read ADR-0002 before implementing lifecycle operations.

Never assume that:

- Authentication proves resource ownership.
- A DELETE endpoint guarantees owner-level authorization.
- HTTP 204 proves the intended resource was safely deleted.
- Separate API request contexts provide server-side data isolation.
- A successful creation response always provides enough information for safe cleanup.

If an operation lacks sufficient ownership, authorization, or cleanup-verification evidence, do not implement or execute it.

Do not weaken ADR-0002 to satisfy B5.

### Current Known Limitation

The existing B5-D2 Phase 2 assessment recommends blocking live lifecycle implementation because safe ownership and cleanup verification have not been established for the available candidates.

Treat that assessment as an existing project decision.

Do not bypass it.

If new evidence becomes available, assess it independently and request explicit human approval before implementing or executing state-changing operations.

Do not mark the full lifecycle requirement complete until real API creation, usage, cleanup and verification have been demonstrated safely.

## 7. Configuration and Security

Use `.env` for local configuration.

Ensure:

- Credentials are never hardcoded.
- `.env` remains Git-ignored.
- `.env.example` contains safe placeholders only.
- Authentication state is not committed.
- API tokens are not printed in logs.
- Test reports and screenshots do not expose sensitive information.
- No dependencies are added without human approval.

## 8. Validation Requirements

For every implementation change:

- Run relevant JavaScript syntax checks.
- Run focused Playwright tests.
- Check configuration loading.
- Check test discovery.
- Run `git diff --check`.
- Verify existing tests remain unaffected.
- Report what was and was not runtime-tested.

Never report a test as passed unless it was actually executed successfully.

Distinguish:
- Static validation.
- Local or mocked tests.
- Live API verification.
- Browser runtime verification.

## 9. Documentation and Traceability

Maintain accurate documentation.

Update relevant files where necessary:

- `docs/00-ai-usage-log.md`
- `docs/00-ai-review-log.md`
- `docs/09-acceptance/traceability.md`
- Relevant evidence documents.

Record actual work, decisions, evidence and limitations.

Do not invent completion evidence or mark unverified requirements as complete.

## 10. Working Method

Follow this sequence:

### Stage A — Assessment
Inspect the repository and identify outstanding B5 requirements.

### Stage B — Planning
Produce a file-by-file implementation plan.

Explain:
- What needs to change.
- Why it needs to change.
- Dependencies.
- Risks.
- Validation strategy.
- ADR compliance.

Wait for human approval.

### Stage C — Implementation
Implement only approved changes.

Make small, focused modifications.

Preserve existing functionality and uncommitted changes.

### Stage D — Verification
Run the narrowest relevant checks, followed by broader validation where appropriate.

Report actual results and remaining limitations.

### Stage E — Completion Assessment
Produce a B5 completion matrix:

| Requirement | Status | Evidence | Remaining work |
|---|---|---|---|
| Page Objects | | | |
| API client | | | |
| Authentication setup | | | |
| API test-data creation | | | |
| API test-data cleanup | | | |
| Environment configuration | | | |

Only mark B5 fully complete when every mandatory deliverable is implemented and sufficiently verified.

## 11. Strict Restrictions

- Never commit or push without explicit human authorization.
- Never overwrite or revert unrelated user changes.
- Never weaken approved ADRs.
- Never invent application behaviour or API operations.
- Never perform unapproved destructive operations.
- Never hide failed tests or cleanup failures.
- Never claim completion without evidence.
- Ask the human when an architectural or safety decision requires approval.

## Final Objective

Deliver a stable, maintainable and evidence-backed B5 automation framework.

If a mandatory requirement cannot safely be completed, document the blocker, explain the evidence needed to resolve it, and report B5 as partially complete rather than weakening the project's safety or quality standards.