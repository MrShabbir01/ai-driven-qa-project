# B6 – Final Review and Git Staging

Act as a senior QA automation engineer and perform a final review of the completed B6 implementation in this repository.

## 1. Review Project Rules

Before making any changes:

- Read `AGENTS.md` and follow all project instructions.
- Review the B6 requirements, acceptance criteria, and relevant project documentation.
- Preserve existing architecture, naming conventions, traceability, and documentation structure.
- Treat existing uncommitted changes as intentional unless proven otherwise.
- Do not overwrite, discard, or revert unrelated work.

## 2. Review B6 Implementation

Verify the completed B6 deliverables, including:

- Playwright UI automation tests.
- API automation and OpenAPI contract tests.
- Page Objects, fixtures, helpers, and API clients.
- Authentication and test-data handling.
- End-to-end journey coverage.
- Isolation-related coverage and its documented limitations.
- Accessibility smoke tests and documented findings.
- SRS requirement traceability.
- AI usage and review logs.
- Relevant configuration and environment examples.

Do not assume that a test passing means the entire requirement is fully covered. Identify limitations and distinguish between implemented, verified, blocked, and deferred work.

## 3. Verify Existing Evidence

Use existing test results and documented evidence wherever possible.

- Do not rerun the full test suite unnecessarily.
- Do not modify test expectations simply to make tests pass.
- Do not suppress accessibility violations or weaken assertions.
- Do not claim that external application defects have been fixed.
- Do not claim full server-side isolation when only collection-state or browser-context isolation has been verified.
- Do not change SRS requirements or ADR decisions without approval.

If new execution is genuinely necessary, explain why before running it.

## 4. Review Git Changes

Inspect the current repository state:

- Run `git status`.
- Review modified, added, deleted, and untracked files.
- Inspect relevant diffs.
- Identify generated reports, temporary files, secrets, authentication state, and unrelated changes.
- Confirm `.env`, credentials, tokens, and `playwright/.auth/` are not included in staging.

Preserve existing user changes, including `AGENTS.md`.

## 5. Git Staging

If the user has explicitly requested staging:

- Stage the reviewed B6 changes using `git add .` only after confirming the working directory contains no unrelated or sensitive files.
- Inspect the staged changes using `git diff --cached`.
- Run `git status` again.
- Report exactly which files are staged and identify anything intentionally excluded.

If unrelated or sensitive files are present, do not blindly execute `git add .`. Explain the issue and request approval or stage only the verified files.

## 6. Restrictions

- Do not commit.
- Do not push.
- Do not amend existing commits.
- Do not reset, clean, stash, or discard user changes.
- Do not modify CI/CD configuration or project architecture without approval.
- Do not introduce new dependencies without justification and approval.
- Do not expose credentials or sensitive information in logs or reports.

## 7. Final Report

Provide a concise report covering:

1. B6 implementation review result.
2. Acceptance criteria status.
3. Existing test evidence.
4. Known limitations and deferred requirements.
5. Documentation and traceability status.
6. Git working-tree status.
7. Staged files, if staging was authorized.
8. Any remaining issues requiring human approval.

The final result must accurately distinguish between completed work and work with documented limitations.

Human approval is required before any commit or push.