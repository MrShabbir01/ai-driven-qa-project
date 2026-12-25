# ADR-0001: Retain Playwright Test for QA Automation

## Status
Accepted — 2026-12-25

## Context

The project needs a JavaScript browser and API automation framework for evidence-based verification of Toolshop. The repository declares `@playwright/test` `^1.66.1`, configures Chromium, Firefox, and WebKit, and has a GitHub Actions workflow that installs Playwright browsers and runs `npx playwright test`. The SRS is traced to UI and API requirements, and the project instructions require Playwright Test for browser and API automation.

The repository is not yet a complete Toolshop automation framework. It currently has only the Playwright starter example, which targets `playwright.dev`; it does not yet have Toolshop-specific tests, fixtures, Page Objects, API helpers, or test-data factories. This decision retains the existing framework. It does not approve dependency, browser, configuration, or CI changes.

### Options against the planning criteria

| Criterion | Playwright Test | Cypress | WebdriverIO |
|---|---|---|---|
| Browser coverage | Chromium, Firefox, and WebKit are documented and already configured in this repository. | Supports Chromium-family browsers and Firefox; its browser guide characterizes WebKit support as experimental. This is a material limitation for the currently configured three-engine target. | Supports browser automation across major engines through its WebDriver and automation backends; exact browser/version support for this project remains [verify]. |
| API testing | Includes `APIRequestContext` and API testing guidance, allowing contract/API work in the existing test runner. | Provides `cy.request()` and API testing guidance. | Provides browser and HTTP/client APIs; how a project should structure API contract testing alongside browser tests remains a project choice. |
| Authentication and session reuse | Browser contexts isolate tests; documented authentication-state reuse can reduce repeated UI login work. State handling must protect credentials and session material. | `cy.session()` caches and restores browser sessions; test isolation and session behavior require deliberate setup. | Session commands support creating and restoring sessions; project-level isolation and safe session storage still need design. |
| Isolation and parallel execution | Browser contexts provide isolated browser state; the runner supports parallel execution with worker and project controls. | Test isolation is documented; Cypress Cloud provides parallelization orchestration. Cloud usage is an additional service choice and is not adopted here. | The runner supports parallel test execution; worker, capability, and environment allocation require configuration. |
| Existing project fit | Direct fit with the current dependency, three configured browser projects, JavaScript setup, and GitHub Actions workflow. | Would require replacing framework APIs, configuration, browser setup, workflow commands, and starter tests. Achieving the current WebKit target would also require addressing the guide's experimental characterization. | Would require replacing framework APIs, configuration, browser setup, workflow commands, and starter tests, and selecting/configuring the runner and browser services. |
| Migration implications | No framework migration is needed. The starter test still needs to be replaced or extended with approved Toolshop-specific coverage. | Migration would touch test syntax, fixtures, configuration, browser coverage, CI, and reporting. No migration is approved. | Migration would touch test syntax, runner/configuration, browser capabilities, CI, and reporting. No migration is approved. |

These are checked-in configuration facts and documented framework capabilities, not measured comparative speed, stability, cost, or runtime compatibility for this project.

## Decision

Retain Playwright Test as the project framework for browser and API automation. The decision follows the existing dependency and JavaScript setup, configured Chromium/Firefox/WebKit projects, current GitHub Actions integration, and the project requirement naming Playwright Test. Avoiding a framework migration preserves the current setup and avoids unapproved changes. This decision does not establish that a complete Toolshop framework exists; that work remains subject to its own approved implementation task.

## Consequences

### Positive

- Keeps the checked-in dependency, browser projects, and CI command aligned with project instructions.
- Supports UI and API automation in the selected JavaScript test framework.
- Retains the three configured browser engines without adopting Cypress's documented experimental WebKit support.
- Avoids migration work and unapproved changes to dependencies, browser configuration, or CI.

### Negative

- Existing starter coverage is not Toolshop coverage; framework helpers, fixtures, traceable tests, and controlled test data still need design and implementation.
- Browser versions, target environment, approved accounts, and API runtime behavior remain to be verified before tests can make runtime claims.
- Browser setup and cross-browser runs still require CI resources and maintenance.

### Neutral

- Framework choice does not decide test scope, test-data ownership, authentication strategy, or whether any state-changing test is safe to run.
- Playwright retries are configured in CI. Any retry policy for state-changing operations must account for an unknown prior outcome; see ADR-0002.

## Alternatives Considered

### Cypress

Cypress has browser testing, API request support, session caching, test isolation, and Cloud parallelization documentation. It was not selected because the project already uses Playwright Test, current instructions name Playwright Test, migration would replace the existing setup and CI integration, and Cypress documents WebKit support as experimental. No dependency or CI migration is approved.

### WebdriverIO

WebdriverIO provides a JavaScript automation runner, web platform support, session commands, and parallel execution. It was not selected because it would require migration of the existing Playwright dependency, starter tests, configuration, browser setup, and CI workflow without a project requirement that offsets this work. The exact browser/version target for this repository is [verify].

## Risks

| Risk | Likelihood | Impact | Mitigation | Human verification required |
|---|---|---|---|---|
| Configured browser projects may not match the versions or support policy required by the target environment. | [verify] | [verify] | Keep target browser/version claims open; verify the approved support matrix and actual CI browser versions before asserting compatibility. | Yes — confirm supported versions and target environments (SRS OQ-NFR-04). |
| The starter test may be mistaken for existing Toolshop coverage. | [verify] | [verify] | State clearly that the starter example targets `playwright.dev`; trace future Toolshop tests to stable SRS IDs. | Yes — review framework scope and future coverage. |
| Framework retention may leave gaps if required execution capabilities are unavailable in the approved environment. | [verify] | [verify] | Verify environment access and execution prerequisites before planning runtime coverage. | Yes — confirm approved Toolshop/API environment and CI constraints. |

## Deferred Decisions and Open Questions

- Toolshop-specific framework structure, fixtures, Page Objects, API helpers, test-data factories, and test suites are deferred to an approved implementation task.
- Browser version pinning, exact browser support policy, and configuration or CI changes are deferred; this ADR approves none of them.
- Test account provisioning, ownership, cleanup, and UI/API authentication strategy are addressed in ADR-0002.
- Runtime verification and the approved target environment remain open under SRS OQ-SCOPE-01 and OQ-NFR-04.

## References

- Project sources: [AGENTS.md](../../AGENTS.md), [SRS v1.2](../01-srs.md), [architecture](../02-architecture.md), [package.json](../../package.json), [Playwright configuration](../../playwright.config.js), [GitHub Actions workflow](../../.github/workflows/playwright.yml), and [starter test](../../tests/example.spec.js).
- [Playwright Test introduction](https://playwright.dev/docs/intro), [browser support](https://playwright.dev/docs/browsers), [API testing](https://playwright.dev/docs/api-testing), [authentication](https://playwright.dev/docs/auth), [browser contexts](https://playwright.dev/docs/browser-contexts), and [parallelism](https://playwright.dev/docs/test-parallel).
- [Cypress documentation](https://docs.cypress.io/), [cross-browser testing](https://docs.cypress.io/app/guides/cross-browser-testing), [API testing](https://docs.cypress.io/app/guides/api-testing), [`cy.session()`](https://docs.cypress.io/api/commands/session), [test isolation](https://docs.cypress.io/app/core-concepts/test-isolation), and [parallelization](https://docs.cypress.io/cloud/features/smart-orchestration/parallelization).
- [WebdriverIO getting started](https://webdriver.io/docs/gettingstarted), [web platform](https://webdriver.io/docs/platforms/web), [mocks and spies](https://webdriver.io/docs/mocksandspies), [session commands](https://webdriver.io/docs/session-commands), [runner](https://webdriver.io/docs/runner), and [parallel tests](https://webdriver.io/docs/parallel-tests).
- Related decision: [ADR-0002 — Test Data Ownership and Authentication](0002-test-data-and-auth.md).
