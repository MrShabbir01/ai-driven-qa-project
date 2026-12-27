# B11 — Test Summary Report (Toolshop)

## 1. Executive Summary

This Test Summary Report consolidates the verification evidence, requirements traceability, automated test execution results, manual exploratory defect observations, accessibility findings, known limitations, and AI-review reflections for the **Toolshop** AI-Driven QA Project.

- **Overall Quality / Release Readiness Conclusion:** **Not Ready (No-Go for Release Readiness Demonstration)**.
- **Traceability Snapshot (Unique SRS Requirement IDs, from `docs/13-traceability.md`):**
  - **156** total SRS v1.2 requirements (`128 FR-*`, `17 API-*`, `11 NFR-*`); **96** are **P1** (`77 FR-*`, `12 API-*`, `7 NFR-*`).
  - **96 / 96 (100%)** of P1 requirements have acceptance scenarios; **73 / 96 (76.0%)** have designed `TC-*` test cases (`CR-*` coverage records excluded); **55 / 96 (57.3%)** have automated tests (`43/77` P1 `FR-*`, `12/12` P1 `API-*`, `0/7` P1 `NFR-*`); **41 / 96 (42.7%)** achieve complete end-to-end traceability (`SRS → Scenario → TC-* → Automated Test → Executed`, or **40 / 96** excluding `FR-ACCOUNT-001` whose CSV `TC-*` is `Blocked`).
- **Automated Execution Snapshot (Individual Test Runs, Recorded B6 Evidence):**
  - `@P1` UI Functional & E2E: **43 / 43 Passed** on each of Chromium, Firefox, and WebKit.
  - Toolshop API (static OpenAPI + runtime combined): **30 / 30 Passed**.
  - UI Browser-Context Isolation: **1 / 1 Passed**; Local Test-Data Lifecycle: **6 / 6 Passed**; Opt-in Authenticated Identity: **2 / 2 Passed**.
  - Accessibility (`tests/ui/accessibility.spec.js`, `NFR-006` P2): **0 / 5 Passed** due to four external Toolshop UI defects (`B6-A11Y-001`–`B6-A11Y-004`).
- **Exploratory Defect Snapshot (`docs/12-defect-summary.md`):** **5** manual defect candidates (`BUG-001`–`BUG-005`) observed on the separately designated buggy build (`https://with-bugs.practicesoftwaretesting.com/`).

---

## 2. Testing Scope and Evidence Basis

### 2.1 System Under Test Boundaries
- **Normal Application (Requirements & Automated Testing):** `https://practicesoftwaretesting.com` (UI) and `https://api.practicesoftwaretesting.com` (API), per `AGENTS.md` and `docs/01-srs.md` v1.2.
- **Buggy Build (Exploratory Defect Identification Only):** `https://with-bugs.practicesoftwaretesting.com/`, used solely for manual defect discovery in `docs/12-defect-summary.md` and never as a source of expected behavior.

### 2.2 Authoritative Evidence Sources
- `Project guidline.md` and `AGENTS.md` — Project rules, source-of-truth constraints, and B11 reporting requirements.
- `docs/01-srs.md` (v1.2), `docs/09-acceptance/*.feature`, `docs/09-acceptance/traceability.md`, and `docs/10-test-cases.csv` — Requirement, scenario, and test-case design baselines.
- `docs/13-traceability.md` — End-to-end traceability matrix and unique-requirement coverage calculations.
- `docs/00-ai-usage-log.md` and `docs/00-ai-review-log.md` — Recorded B6 execution results, owner review decisions, and `B6-A11Y-001`–`B6-A11Y-004` findings.
- `test-results/.last-run.json` and `tests/**/*.spec.js` — Latest local run status (`"status": "passed"`, `failedTests: []`) and actual automated test inventory.
- `docs/12-defect-summary.md` and `docs/evidence/` — Manual exploratory defect reports and supporting screenshots.

> **Excluded / Absent Artifact:** `docs/11-execution-report.md` is excluded and does not exist in the repository. All execution results in this report are drawn strictly from recorded B6 execution evidence and `test-results/.last-run.json`.

---

## 3. Requirements Coverage and Traceability

Coverage figures below count **unique SRS requirement IDs** from `docs/13-traceability.md`, keeping `CR-*` coverage records separate from designed `TC-*` test cases, and counting static OpenAPI contract tests and runtime API tests together as **API automation**.

| Scope | Total Reqs | Acceptance Scenarios | Designed Test Cases (`TC-*`) | Automated Tests | Passed | Failed | Blocked | Not Automated | Complete End-to-End |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Functional (`FR-*`) — P1 | 77 | 77 (100.0%) | 73 (94.8%) | 43 (55.8%) | 43 | 0 | 3 | 31 | 41 (53.2%) |
| Functional (`FR-*`) — P2 | 48 | 48 (100.0%) | 48 (100.0%) | 5 (10.4%) | 5 | 0 | 6 | 37 | 4 (8.3%) |
| Functional (`FR-*`) — P3 | 3 | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 0 | 0 | 0 | 3 | 0 (0.0%) |
| API (`API-*`) — P1 | 12 | 12 (100.0%) | 0 (0.0%)* | 12 (100.0%) | 12 | 0 | 0 | 0 | 0 (0.0%)* |
| API (`API-*`) — P2 | 5 | 5 (100.0%) | 0 (0.0%)* | 5 (100.0%) | 5 | 0 | 0 | 0 | 0 (0.0%)* |
| Non-Functional (`NFR-*`) — P1 | 7 | 7 (100.0%) | 0 (0.0%)* | 0 (0.0%) | 0 | 0 | 0 | 7 | 0 (0.0%) |
| Non-Functional (`NFR-*`) — P2 | 4 | 4 (100.0%) | 0 (0.0%)* | 1 (25.0%) | 0 | 1 | 0 | 3 | 0 (0.0%) |
| **All P1 Requirements** | **96** | **96 (100.0%)** | **73 (76.0%)** | **55 (57.3%)** | **55** | **0** | **3** | **38** | **41 (42.7%)** |
| **All SRS Requirements** | **156** | **153 (98.1%)** | **121 (77.6%)** | **65 (41.7%)** | **64** | **1** | **9** | **82** | **45 (28.8%)** |

*\*`API-001`–`API-017` and `NFR-001`–`NFR-011` have `CR-*` coverage records in `docs/10-test-cases.csv` (`Execution Readiness = Not applicable`), not `TC-*` designed test cases.*

### 3.1 Reconciliation of P1 Checkout Automation Count (29 vs. 31) and P1 Gaps
Per `docs/13-traceability.md`, there are **31** P1 `FR-CHECK-*` requirements in total (`FR-CHECK-001`–`006`, `FR-CHECK-008`–`011`, `FR-CHECK-014`–`029`, `FR-CHECK-031`–`035`), and **0 of 31** are automated:
- **29** P1 checkout requirements have `Ready` manual `TC-UI-CHECK-*` test cases in `docs/10-test-cases.csv` (`FR-CHECK-001`–`005`, `FR-CHECK-008`–`011`, `FR-CHECK-015`–`029`, `FR-CHECK-031`–`035`).
- **1** P1 checkout requirement (`FR-CHECK-006`) has a `Blocked` manual test case (`TC-UI-CHECK-029`).
- **1** P1 checkout requirement (`FR-CHECK-014`) has only a `CR-FR-CHECK-014-01` coverage record (no `TC-*`).
- **Total P1 `FR-CHECK-*` without automation:** `29 + 1 + 1 = 31`.

Across all P1 categories, **41 P1 requirements** have no automated test (**34** P1 `FR-*` + **7** P1 `NFR-*`):
- **34 P1 `FR-*` without automation:** the **31** P1 `FR-CHECK-*` requirements above, plus `FR-AUTH-028` (`CR-FR-AUTH-028-01`, `[verify]`), `FR-PROD-014` (`TC-UI-PROD-019`, `Blocked`), and `FR-ACCOUNT-003` (`TC-UI-ACCOUNT-003`, `Blocked`).
- **7 P1 `NFR-*` without automation:** `NFR-001`–`NFR-005`, `NFR-007`, `NFR-008` (all `[verify]`, `CR-NFR-*` only).

### 3.2 Blocked P1 Test Cases vs. Requirements Without Automation
There are **4 blocked P1 test cases** in `docs/10-test-cases.csv`, which must be distinguished from the **41 P1 requirements without automation**:
1. `TC-UI-PROD-019` (`FR-PROD-014`) — `Blocked` in CSV, **not automated**.
2. `TC-UI-CHECK-029` (`FR-CHECK-006`) — `Blocked` in CSV, **not automated**.
3. `TC-UI-ACCOUNT-003` (`FR-ACCOUNT-003`) — `Blocked` in CSV, **not automated**.
4. `TC-UI-ACCOUNT-001` (`FR-ACCOUNT-001`) — `Blocked` in CSV, **but automated and Passed** via opt-in `tests/authenticated/account-identity.spec.js` (an unresolved CSV/automation inconsistency).

---

## 4. Automated Test Execution Results

Individual test execution counts below are distinct from the unique requirement counts in Section 3 (multiple tests can map to one requirement, and one E2E test spans multiple requirements):

| Test Suite / File | Test Count | Scope | Recorded B6 Result | Notes |
|---|---:|---|---|---|
| `tests/ui/authentication.spec.js` | 19 | `@P1` UI Auth | **19 / 19 Passed** | Chromium, Firefox, WebKit |
| `tests/ui/catalogue.spec.js` | 8 | `@P1` UI Catalogue | **8 / 8 Passed** | Chromium, Firefox, WebKit |
| `tests/ui/product-details.spec.js` | 9 | `@P1` UI Product Details | **9 / 9 Passed** | 27/27 browser runs (`B6-R1-001` live spacing) |
| `tests/ui/contact.spec.js` | 6 | `@P1` UI Contact | **6 / 6 Passed** | Chromium, Firefox, WebKit |
| `tests/ui/e2e-browse-journey.spec.js` | 1 | `@P1` UI E2E Browse | **1 / 1 Passed** | Chromium, Firefox, WebKit |
| `tests/ui/isolation.spec.js` | 1 | ADR-0002 Context Isolation | **1 / 1 Passed** | Non-SRS client-side isolation (Chromium) |
| `tests/ui/accessibility.spec.js` | 5 | `NFR-006` (P2) Axe Smoke | **0 / 5 Passed (5 Failed)** | External defects `B6-A11Y-001`–`B6-A11Y-004` |
| `tests/auth.setup.js` + `tests/authenticated/account-identity.spec.js` | 2 | Opt-in Authenticated Identity | **2 / 2 Passed** | `auth-setup` + `authenticated-chromium` |
| `tests/api/openapi-contract.spec.js` | 17 | `API-001`–`API-017` Static | **17 / 17 Passed** | OpenAPI contract checks |
| `tests/api/authentication-api.spec.js` | 2 | `API-001`, `API-003` Runtime | **2 / 2 Passed** | Auth runtime checks |
| `tests/api/products-api.spec.js` | 7 | `API-004`–`API-007` Runtime | **7 / 7 Passed** | Read-only product API checks |
| `tests/api/reference-api.spec.js` | 3 | `API-014`, `API-016` + `GET /brands` | **3 / 3 Passed** | 2 SRS `401` checks + 1 supplemental |
| `tests/api/favorites-isolation-api.spec.js` | 1 | Supplemental `getFavorites` | **1 / 1 Passed** | Non-SRS (`B6-R1-002`) |
| `tests/api/test-data-lifecycle.spec.js` | 6 | B5-D2 Phase 1 Local | **6 / 6 Passed** | Local registry checks (non-SRS) |

---

## 5. Defect Summary

All five `BUG-*` entries in `docs/12-defect-summary.md` are **manual exploratory observations** on `https://with-bugs.practicesoftwaretesting.com/` and **not formal automated or scripted test executions**:

| Defect ID | Title | Mapped SRS / Test Case | Proposed Severity | Evidence Status & Completeness |
|---|---|---|---|---|
| `BUG-001` | Grinder category filter returns no products on Power Tools page | `FR-CAT-020` (P2) / `TC-UI-CAT-021` (`Ready`) | Medium | Buggy screenshot `docs/evidence/BUG-001-power-tools-grinder.webp` present; original-version comparison reported by owner. |
| `BUG-002` | Incorrect error notification shown after successful Add to cart | `FR-PROD-014` (P1) / `TC-UI-PROD-019` (`Blocked`) | Medium | `docs/evidence/BUG-002-add-to-cart-false-error.webp` present; buggy route `/product/1` differs from SRS route; formal test remains `Blocked`. |
| `BUG-003` | Combination Pliers quantity increment button does not increase quantity | `FR-PROD-012` (P2) / `TC-UI-PROD-014` (`Ready`) | Medium | **Incomplete evidence:** `evidence/BUG-003-quantity-plus-no-increment.webp` referenced in `docs/12-defect-summary.md` is **missing** from `docs/evidence/` (only contextual `Screenshot From 2026-12-27 19-56-53.webp` is present). |
| `BUG-004` | Home navigation link opens Contact page | Coverage gap (no SRS/TC ID) | Medium | `docs/evidence/BUG-004-contact-page-destination.webp` present; no Home-navigation requirement/TC exists. |
| `BUG-005` | Signed-in account menu displays “User Data not found” instead of recorded username | `FR-ACCOUNT-003` (P1) / `TC-UI-ACCOUNT-003` (`Blocked`) | Medium | `docs/evidence/BUG-005-account-user-data-not-found.webp` present; formal test remains `Blocked`. |

---

## 6. Accessibility Findings

Automated accessibility scanning (`tests/ui/accessibility.spec.js`, mapped to **P2** `NFR-006`) is **distinct from the 7 P1 NFR automation gaps** (`NFR-001`–`NFR-005`, `NFR-007`, `NFR-008`, which have zero automated tests).

- **Execution Result:** **0 / 5** scans passed across Home (`/`), Login (`/auth/login`), Registration (`/auth/register`), Combination Pliers (`/product/*`), and Contact (`/contact`).
- **Four Confirmed External Toolshop Defects (`docs/00-ai-review-log.md`):**
  1. `B6-A11Y-001` (**Serious**, WCAG 2.1 A / 2.5.3 `label-content-name-mismatch`): `<button id="language" aria-label="Select language">` omits visible text in its accessible name (all 5 pages).
  2. `B6-A11Y-002` (**Critical**, WCAG 2.0 A / 4.1.2 `button-name`): `.btn-outline-secondary` password-toggle button has no discernible accessible name (Login and Registration).
  3. `B6-A11Y-003` (**Serious**, WCAG 2.0 A / 1.3.1 `list`): Invalid `<ul>` nesting containing `<fieldset>` or nested `<ul>` directly (Home and Registration).
  4. `B6-A11Y-004` (**Serious**, WCAG 2.2 AA / 2.5.8 `target-size`): Related-product `More information` links measure `132.9px × 22px` (< `24px × 24px` minimum) without sufficient spacing (Combination Pliers).
- **Conformance Disclaimer:** Automated `@axe-core/playwright` scans and limited keyboard smoke checks **do not establish full WCAG 2.2 Level AA conformance**.

---

## 7. Known Limitations and Risks

1. **Checkout P1 Automation Gap:** All **31** P1 `FR-CHECK-*` requirements (including 29 `Ready` manual `TC-UI-CHECK-*` cases) have **zero** automated tests, leaving the entire cart/checkout UI flow unverified by automation.
2. **Unresolved `[verify]` Requirements:** `FR-AUTH-028` (password character-class policy) and all **11** `NFR-*` targets remain `[verify]` in `docs/01-srs.md`.
3. **Static-Only API Coverage for Mutating/Checkout Endpoints:** `API-002`, `API-008`–`API-012`, `API-015` (P1) and `API-013`, `API-017` (P2) are verified only against the static `docs/evidence/openapi.json` contract, not against live runtime endpoints.
4. **Inconsistent Account/Spec States:** `FR-PROD-009` live spacing (`200mm`/`2years`/`340g` vs SRS `200 mm`/`2 years`/`340 g`), `FR-ACCOUNT-001` (`Blocked` in CSV vs opt-in `Passed`), and `FR-ACCOUNT-003` (hardcoded `Jack Howe` vs `TOOLSHOP_USER_DISPLAY_NAME`).
5. **Single-Run Evidence Limit:** Recorded B6 execution results and `test-results/.last-run.json` do not provide multi-run flakiness statistics.

---

## 8. AI Reflection: Six Documented Cases of AI Errors or Overstatements

The project logs (`docs/00-ai-review-log.md`) document concrete instances where AI-generated drafts were incorrect, incomplete, or overstated, and how human-led reviews caught and corrected them:

1. **Omitted Documented API Endpoint (`SRS-R1-002`, High):** The AI-drafted SRS (`OQ-API-01`) claimed no contact/message submission operation existed in the API. Independent review against `docs/evidence/openapi.json` caught `POST /messages` (`sendMessage`). Corrected by adding `API-017` and updating `OQ-API-01`.
2. **Overstated Accessibility Conformance (`SRS-R1-007`, Medium):** The AI-drafted `NFR-006` implied that axe-core scans and basic keyboard checks establish full WCAG 2.2 Level AA conformance. Review caught this overstatement; `NFR-006` was narrowed to zero serious/critical axe findings and keyboard operability of P1 smoke controls, with explicit non-conformance caveats.
3. **Unreconciled Requirement Inventory Math (`B2-R1-001`, High):** The AI-drafted B2 plan stated 153 P1/P2 requirements while its category counts (`72+48`, `12+5`, `7+4`) summed to 148. Review forced direct re-extraction from SRS v1.2, correcting the counts to `77+48` FR, `12+5` API, `7+4` NFR (`96 P1 + 57 P2 = 153`, `156` total).
4. **Fabricated/Mismatched Interface Schema Details (`A6-R1-001`, `A6-R1-003`, High/Medium):** In `docs/04-interfaces.md` (`IF-15`), AI output used an incorrect `CreditCardDetails` property name, invented length constraints, omitted `card_holder_name`, and misreported `BuyNowPayLaterDetails.monthly_installments` as integer instead of string. Review against `openapi.json` caught and corrected all fields/types.
5. **SRS Spacing vs. Live UI Mismatch (`B6-R1-001`, Low):** SRS `FR-PROD-009` recorded specification values with spaces (`200 mm`, `2 years`, `340 g`), causing initial automated UI assertions to fail against live Toolshop (`200mm`, `2years`, `340g`). Execution failure and DOM inspection surfaced the discrepancy; the owner approved updating `tests/ui/product-details.spec.js` while preserving SRS traceability.
6. **Misframed Supplemental Isolation Test (`B6-R1-002`, Medium):** In `tests/api/favorites-isolation-api.spec.js`, initial framing treated Account 2's empty favorites list (`length === 0`) as potential cross-account isolation proof/defect. Owner review clarified Account 2 has an empty collection by design and reclassified the test as supplemental collection verification.

---

## 9. Final Quality / Readiness Assessment and Recommendations

### Readiness Conclusion: **Not Ready (No-Go)**
Release readiness is **not demonstrated** based on the current evidence:
- While all executed `@P1` UI tests (`43/43` per browser) and Toolshop API tests (`30/30`) passed, **41 of 96 P1 requirements** (**34** P1 `FR-*`, including all **31** P1 `FR-CHECK-*`, plus **7** P1 `NFR-*`) lack automated tests.
- **3** unautomated P1 test cases (`TC-UI-PROD-019`, `TC-UI-CHECK-029`, `TC-UI-ACCOUNT-003`) remain `Blocked` in `docs/10-test-cases.csv`.
- **0 / 5** accessibility scans passed (`B6-A11Y-001`–`B6-A11Y-004`).

### Prioritized Recommendations
1. **Automate the 29 `Ready` P1 checkout test cases (`TC-UI-CHECK-*`)** in a dedicated checkout UI spec to close the largest P1 automation gap.
2. **Reconcile CSV vs. automation inconsistencies:** align `TC-UI-ACCOUNT-001` (`Blocked` vs. `account-identity.spec.js`), `FR-PROD-009` spacing (`B6-R1-001`), and `FR-ACCOUNT-003` (`Jack Howe` vs. `TOOLSHOP_USER_DISPLAY_NAME`).
3. **Complete missing defect evidence:** add `evidence/BUG-003-quantity-plus-no-increment.webp` to `docs/evidence/` and resolve the 3 remaining `Blocked` P1 test cases once prerequisites are approved.
4. **Resolve `[verify]` open questions** for `FR-AUTH-028` and `NFR-001`–`NFR-005`, `NFR-007`, `NFR-008` before designing/automating NFR tests.
5. **Report `B6-A11Y-001`–`B6-A11Y-004` upstream** to Toolshop maintainers without suppressing axe-core rules.
