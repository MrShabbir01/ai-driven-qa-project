# Project instructions for Codex

## Project context
- Application under test: Toolshop.
- Use the normal Toolshop application for requirements verification and automated testing.
- Use the separately designated buggy version only for defect identification. Its URL is intentionally unset until confirmed by the assignment/source.
- This is a solo project. The human owner makes final decisions and reviews all AI-generated work.
- Stack: JavaScript (ES modules), Node.js 22, npm, and Playwright Test.
- Installed Playwright Test version reported at setup: 1.66.1.
- Browser projects: Chromium, Firefox, and WebKit.

## Source-of-truth and evidence rules
1. Never invent application behavior, requirements, UI labels, API endpoints, HTTP methods, request/response fields, status codes, or error messages.
2. Verify API claims against the checked-in OpenAPI document and UI behavior against the normal live application.
3. If sources disagree, report the discrepancy and ask the human to decide.
4. Mark unverified statements `[verify]` and state what evidence is needed.
5. Trace requirements and tests to stable SRS IDs once the SRS exists.
6. Distinguish observed facts, specification facts, assumptions, and recommendations.
7. Do not use the buggy application as the source of truth for expected behavior.

## Human review and AI evidence
- AI drafts; the human decides. Never mark AI-generated work approved without human review.
- Record meaningful AI use in `docs/00-ai-usage-log.md`.
- Record review findings, decisions, and reasons in `docs/00-ai-review-log.md`.
- Do not fabricate findings, evidence, execution results, defects, or test outcomes.

## Coding conventions
- Use JavaScript only unless the human explicitly approves a change.
- Use Playwright Test (`@playwright/test`) for browser and API automation.
- Prefer accessible locators: `getByRole`, `getByLabel`, `getByPlaceholder` when appropriate, `getByTestId` (project convention: `data-test-id`), then stable visible text.
- Avoid CSS/XPath unless no robust user-facing locator is available; explain why.
- Use web-first Playwright assertions.
- Avoid fixed sleeps (`page.waitForTimeout`) and arbitrary waits. Wait for observable conditions.
- Keep tests independent, deterministic, and focused.
- Use `test.step` for multi-stage workflows where it improves clarity.
- Keep test data separate from test logic where practical.
- Page Objects expose actions/state; tests own assertions.
- Use clear kebab-case file names.
- Do not add dependencies without explaining why and obtaining human approval.
- Do not modify `playwright.config.js` or CI workflow unless the task explicitly includes it and the human approves the plan.

## Page Object architecture
- Use focused Page Object classes for application pages or clearly defined page areas.
- A shared BasePage class is optional; introduce one only when reusable functionality justifies it.
- Page Object constructors should accept `page` only unless an approved architectural decision requires otherwise.
- Keep locators in their corresponding Page Objects.
- Do not put test assertions inside Page Objects.
- Keep authentication, API operations and test-data lifecycle in appropriate fixtures or service helpers rather than mixing them into UI Page Objects.

## Security and test data
- Never commit credentials, API tokens, cookies, storage state, or other secrets.
- Store local secrets in `.env`; keep `.env` ignored by Git.
- `.env.example` may contain variable names and safe, non-secret values only.
- Never use another user's account or modify/delete another user's data.
- Prefer project-owned test accounts and data. Explain cleanup before implementing destructive operations.
- Do not print secrets in logs, reports, screenshots, prompts, or test output.

## Environment configuration
- Use `TOOLSHOP_BASE_URL` for the normal Toolshop UI application URL.
- Use `TOOLSHOP_API_BASE_URL` for the Toolshop API base URL.
- Use `TOOLSHOP_USER_EMAIL` and `TOOLSHOP_USER_PASSWORD` for the dedicated test account.
- Load local environment variables from `.env` using an approved mechanism compatible with the existing Node.js setup.
- Validate required configuration and fail clearly when required variables are missing.
- Never use real credentials as defaults or fallback values.
- CI credentials must be supplied through GitHub Secrets.
- Keep `.env.example` synchronized with the required variable names, using safe placeholders only.

## Working method
1. Inspect relevant files and Git state before editing.
2. For multi-file or architectural work, present a plan and wait for approval before editing.
3. Make small, task-scoped changes. Preserve working configuration unless a change is approved.
4. Run the narrowest relevant validation, then broader tests when appropriate.
5. Report what changed, what was checked, what remains unverified, and commands for the human.
6. If information is missing or sources are ambiguous, ask instead of guessing.

## Project structure
- `docs/` — project documentation and evidence
- `docs/evidence/` — screenshots, captured specifications, and verification evidence
- `docs/prompts/` — reusable prompts
- `src/` — shared automation code, fixtures, Page Objects, and API helpers (introduced in the framework task)
- `tests/ui/` and `tests/api/` — UI and API tests (introduced when the framework is ready)
- `tests/` — currently contains the Playwright starter example

## Current environment notes
- Node.js 22.x and npm 9.x were reported at setup.
- Playwright Test 1.66.1 was reported at setup.
- Current Playwright config declares Chromium, Firefox, and WebKit.
- Do not assume an auth fixture, Page Object base class, API client, `.env` loader, or test-data factory exists until inspected.
