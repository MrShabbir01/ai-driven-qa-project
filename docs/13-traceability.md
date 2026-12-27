# B10 — Requirements Traceability Matrix

## 1. Scope, Traceability Chain, and Evidence Sources

This document establishes the end-to-end requirements traceability matrix for the **Toolshop** application under test:

`SRS Requirement → Acceptance Scenario (.feature) → Designed Test Case (TC-*) → Automated Test (.spec.js) → Execution Status`

### Evidence Sources Used

- **Requirements baseline:** `docs/01-srs.md` (SRS v1.2 — 128 `FR-*`, 17 `API-*`, 11 `NFR-*`; 156 total).

- **Acceptance scenarios:** `docs/09-acceptance/*.feature` (8 feature files, 153 scenarios) and `docs/09-acceptance/traceability.md`.

- **Test case design:** `docs/10-test-cases.csv` (179 rows: 129 `Designed Test Case` `TC-*` rows and 50 `Coverage Record` `CR-*` rows).

- **Automated tests:** `tests/ui/*.spec.js`, `tests/api/*.spec.js`, `tests/authenticated/account-identity.spec.js`, `tests/auth.setup.js`.

- **Execution evidence:** `docs/00-ai-usage-log.md` (B6 execution summary), `docs/00-ai-review-log.md` (`B6-R1-*`, `B6-A11Y-R1`), `test-results/.last-run.json`, and `playwright-report/index.html`. **Note:** `docs/11-execution-report.md` does not exist in the repository.

**API Execution Clarification:** B6 API execution completed with **30/30 automated tests passed**:
- 17 static OpenAPI contract tests
- 11 SRS-backed runtime API tests
- 2 supplemental API tests

The traceability coverage figures count **unique SRS requirement IDs**, not individual test executions.

- **Defect summary:** `docs/12-defect-summary.md` (`BUG-001`–`BUG-005`) and `docs/00-ai-review-log.md` (`B6-A11Y-001`–`B6-A11Y-004`).

### Accounting Rules

- Coverage percentages are calculated using **unique SRS requirement IDs**, not raw test counts.

- `CR-*` coverage records in `docs/10-test-cases.csv` are **not** counted as designed `TC-*` test cases.

- Static OpenAPI contract tests (`tests/api/openapi-contract.spec.js`) and runtime API tests (`tests/api/authentication-api.spec.js`, `tests/api/products-api.spec.js`, `tests/api/reference-api.spec.js`) are counted together as **API automation**.

- Execution status values used: `Passed`, `Failed`, `Blocked`, `Not run`, `Not automated`.


## 2. Coverage Summary (Unique Requirement IDs)

| Scope | Total Reqs | Acceptance Scenarios | Designed Test Cases (`TC-*`) | Automated Tests | Passed | Failed | Blocked | Not Automated | Complete End-to-End |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Functional (`FR-*`) — P1 | 77 | 77 (100.0%) | 73 (94.8%) | 43 (55.8%) | 43 | 0 | 3 | 31 | 41 (53.2%) |
| Functional (`FR-*`) — P2 | 48 | 48 (100.0%) | 45 (93.8%) | 4 (8.3%) | 4 | 0 | 6 | 38 | 4 (8.3%) |
| Functional (`FR-*`) — P3 | 3 | 0 (0.0%) | 3 (100.0%) | 0 (0.0%) | 0 | 0 | 0 | 3 | 0 (0.0%) |
| API (`API-*`) — P1 | 12 | 12 (100.0%) | 0 (0.0%) | 12 (100.0%) | 12 | 0 | 0 | 0 | 0 (0.0%) |
| API (`API-*`) — P2 | 5 | 5 (100.0%) | 0 (0.0%) | 5 (100.0%) | 5 | 0 | 0 | 0 | 0 (0.0%) |
| Non-Functional (`NFR-*`) — P1 | 7 | 7 (100.0%) | 0 (0.0%) | 0 (0.0%) | 0 | 0 | 0 | 7 | 0 (0.0%) |
| Non-Functional (`NFR-*`) — P2 | 4 | 4 (100.0%) | 0 (0.0%) | 1 (25.0%) | 0 | 1 | 0 | 3 | 0 (0.0%) |
| **All P1 Requirements** | 96 | 96 (100.0%) | 73 (76.0%) | 55 (57.3%) | 55 | 0 | 3 | 38 | 41 (42.7%) |
| **All SRS Requirements** | 156 | 153 (98.1%) | 121 (77.6%) | 65 (41.7%) | 64 | 1 | 9 | 82 | 45 (28.8%) |

## 3. Functional Requirements Traceability Matrix (`FR-*`)


### 3.1 Authentication (`FR-AUTH-*`)

| SRS ID | Priority | Acceptance Scenario | Test Case (`TC-*` / `CR-*`) | Automated Test(s) | Execution Status | Defect / Notes |
|---|---|---|---|---|---|---|
| FR-AUTH-001 | P1 | `docs/09-acceptance/authentication.feature`: The Login page shall be available to a guest at `/auth/login` and display the heading `Login` | `TC-UI-AUTH-001` (Ready) | `tests/ui/authentication.spec.js` — "Login page displays Login heading at /auth/login" | Passed | — |
| FR-AUTH-002 | P1 | `docs/09-acceptance/authentication.feature`: On Login, submitting an empty Email address field shall display `Email is required` | `TC-UI-AUTH-002` (Ready) | `tests/ui/authentication.spec.js` — "Login rejects empty email with Email is required" | Passed | — |
| FR-AUTH-003 | P1 | `docs/09-acceptance/authentication.feature`: On Login, submitting an empty Password field shall display `Password is required` | `TC-UI-AUTH-003` (Ready) | `tests/ui/authentication.spec.js` — "Login rejects empty password with Password is required" | Passed | — |
| FR-AUTH-004 | P3 | Missing (P3 out of B2 scope) | `TC-UI-AUTH-028` (Ready) | Not automated | Not automated | — |
| FR-AUTH-005 | P2 | `docs/09-acceptance/authentication.feature`: The Login page shall expose the `Show/Hide Password` icon button beside the Password input | `TC-UI-AUTH-004` (Ready) | Not automated | Not automated | — |
| FR-AUTH-006 | P1 | `docs/09-acceptance/authentication.feature`: The Login page shall provide a `Register your account` link to `/auth/register` | `TC-UI-AUTH-005` (Ready) | `tests/ui/authentication.spec.js` — "Login Register your account link navigates to /auth/register" | Passed | — |
| FR-AUTH-007 | P2 | `docs/09-acceptance/authentication.feature`: The Login page shall provide a `Forgot your Password?` link to `/auth/forgot-password` | `TC-UI-AUTH-006` (Ready) | Not automated | Not automated | — |
| FR-AUTH-008 | P1 | `docs/09-acceptance/authentication.feature`: The Customer registration page shall be available to a guest at `/auth/register` and display the heading `Customer registration` | `TC-UI-AUTH-007` (Ready) | `tests/ui/authentication.spec.js` — "Registration page displays Customer registration heading" | Passed | — |
| FR-AUTH-009 | P1 | `docs/09-acceptance/authentication.feature`: Submitting the registration form with First name empty shall display `First name is required` | `TC-UI-AUTH-008` (Ready) | `tests/ui/authentication.spec.js` — "Registration rejects empty First name" | Passed | — |
| FR-AUTH-010 | P1 | `docs/09-acceptance/authentication.feature`: Submitting the registration form with Last name empty shall display `Last name is required` | `TC-UI-AUTH-009` (Ready) | `tests/ui/authentication.spec.js` — "Registration rejects empty Last name" | Passed | — |
| FR-AUTH-011 | P1 | `docs/09-acceptance/authentication.feature`: Submitting the registration form with Date of Birth empty shall display both `Please enter a valid date in YYYY-MM-DD format.` and `Date of Birth is required` | `TC-UI-AUTH-010` (Ready) | `tests/ui/authentication.spec.js` — "Registration rejects empty Date of Birth with both required messages" | Passed | — |
| FR-AUTH-012 | P1 | `docs/09-acceptance/authentication.feature`: Submitting the registration form without selecting a Country shall display `Country is required` | `TC-UI-AUTH-011` (Ready) | `tests/ui/authentication.spec.js` — "Registration rejects empty Country" | Passed | — |
| FR-AUTH-013 | P1 | `docs/09-acceptance/authentication.feature`: Submitting the registration form with Postal code empty shall display `Postcode is required` | `TC-UI-AUTH-012` (Ready) | `tests/ui/authentication.spec.js` — "Registration rejects empty Postal code" | Passed | — |
| FR-AUTH-014 | P1 | `docs/09-acceptance/authentication.feature`: Submitting the registration form with House number empty shall display `House number is required` | `TC-UI-AUTH-013` (Ready) | `tests/ui/authentication.spec.js` — "Registration rejects empty House number" | Passed | — |
| FR-AUTH-015 | P1 | `docs/09-acceptance/authentication.feature`: Submitting the registration form with Street empty shall display `Street is required` | `TC-UI-AUTH-014` (Ready) | `tests/ui/authentication.spec.js` — "Registration rejects empty Street" | Passed | — |
| FR-AUTH-016 | P1 | `docs/09-acceptance/authentication.feature`: Submitting the registration form with City empty shall display `City is required` | `TC-UI-AUTH-015` (Ready) | `tests/ui/authentication.spec.js` — "Registration rejects empty City" | Passed | — |
| FR-AUTH-017 | P1 | `docs/09-acceptance/authentication.feature`: Submitting the registration form with State empty shall display `State is required` | `TC-UI-AUTH-016` (Ready) | `tests/ui/authentication.spec.js` — "Registration rejects empty State" | Passed | — |
| FR-AUTH-018 | P1 | `docs/09-acceptance/authentication.feature`: Submitting the registration form with Phone empty shall display `Phone is required.` | `TC-UI-AUTH-017` (Ready) | `tests/ui/authentication.spec.js` — "Registration rejects empty Phone with period" | Passed | — |
| FR-AUTH-019 | P1 | `docs/09-acceptance/authentication.feature`: Submitting the registration form with Email address empty shall display `Email is required` | `TC-UI-AUTH-018` (Ready) | `tests/ui/authentication.spec.js` — "Registration rejects empty Email address" | Passed | — |
| FR-AUTH-020 | P1 | `docs/09-acceptance/authentication.feature`: The recorded empty-password registration state shall display `Password is required`, `Password must be minimal 6 characters long.`, and `Password can not include invalid characters.` as observed UI messages; the six-character message does not establish the password policy | `TC-UI-AUTH-019` (Ready) | `tests/ui/authentication.spec.js` — "Registration displays recorded empty Password messages" | Passed | — |
| FR-AUTH-021 | P2 | `docs/09-acceptance/authentication.feature`: The registration page shall display the recorded password guidance: `Be at least 8 characters long`, `Contain both uppercase and lowercase letters`, `Include at least one number`, and `Have at least one special symbol (e.g., @, #, $, etc.)` | `TC-UI-AUTH-020` (Ready) | Not automated | Not automated | — |
| FR-AUTH-022 | P2 | `docs/09-acceptance/authentication.feature`: The registration page shall display the password strength labels `Weak`, `Moderate`, `Strong`, `Very Strong`, and `Excellent` | `TC-UI-AUTH-021` (Ready) | Not automated | Not automated | — |
| FR-AUTH-023 | P2 | `docs/09-acceptance/authentication.feature`: The registration page shall expose a `Show/Hide Password` icon button | `TC-UI-AUTH-022` (Ready) | Not automated | Not automated | — |
| FR-AUTH-024 | P1 | `docs/09-acceptance/authentication.feature`: The registration page shall expose a `Register` submit button | `TC-UI-AUTH-023` (Ready) | `tests/ui/authentication.spec.js` — "Registration page exposes Register submit button" | Passed | — |
| FR-AUTH-025 | P2 | `docs/09-acceptance/authentication.feature`: The Forgot Password page shall be available to a guest at `/auth/forgot-password` and display the heading `Forgot Password` | `TC-UI-AUTH-024` (Ready) | Not automated | Not automated | — |
| FR-AUTH-026 | P2 | `docs/09-acceptance/authentication.feature`: Submitting the Forgot Password form with Email address empty shall display `Email is required` | `TC-UI-AUTH-025` (Ready) | Not automated | Not automated | — |
| FR-AUTH-027 | P2 | `docs/09-acceptance/authentication.feature`: The Forgot Password page shall expose a `Set New Password` submit button | `TC-UI-AUTH-026` (Ready) | Not automated | Not automated | — |
| FR-AUTH-028 | P1 | `docs/09-acceptance/authentication.feature`: Registration passwords shall contain at least 8 characters. [verify] The complete required character-class policy remains unresolved | None (`CR-FR-AUTH-028-01` — Coverage Record only) | Not automated | Not automated | — |
| FR-AUTH-029 | P1 | `docs/09-acceptance/authentication.feature`: After successful login, Toolshop shall redirect the user to the `My account` page | None (`CR-FR-AUTH-029-01` — Coverage Record only) | `tests/authenticated/account-identity.spec.js` — "Authenticated session belongs to the expected user in UI and GET /users/me" | Passed | — |
| FR-AUTH-030 | P1 | `docs/09-acceptance/authentication.feature`: After successful login, Toolshop shall display the authenticated user’s name in the top section of the UI | None (`CR-FR-AUTH-030-01` — Coverage Record only) | `tests/authenticated/account-identity.spec.js` — "Authenticated session belongs to the expected user in UI and GET /users/me" | Passed | — |
| FR-AUTH-031 | P1 | `docs/09-acceptance/authentication.feature`: Login with invalid credentials shall be rejected with `Invalid email or password` | `TC-UI-AUTH-027` (Ready) | `tests/ui/authentication.spec.js` — "Login rejects synthetic invalid credentials" | Passed | — |
| FR-AUTH-032 | P2 | `docs/09-acceptance/authentication.feature`: [verify] The expected outcome after activating `Sign in with Google` is not established by the available evidence | None (`CR-FR-AUTH-032-01` — Coverage Record only) | Not automated | Not automated | — |
| FR-AUTH-033 | P2 | `docs/09-acceptance/authentication.feature`: After a password recovery request is accepted, Toolshop shall prompt the user to enter a new password | None (`CR-FR-AUTH-033-01` — Coverage Record only) | Not automated | Not automated | — |
| FR-AUTH-034 | P2 | `docs/09-acceptance/authentication.feature`: After the user submits the new password in the recovery flow, Toolshop shall redirect the user to the `My account` page | None (`CR-FR-AUTH-034-01` — Coverage Record only) | Not automated | Not automated | — |

### 3.2 Product Catalogue (`FR-CAT-*`)

| SRS ID | Priority | Acceptance Scenario | Test Case (`TC-*` / `CR-*`) | Automated Test(s) | Execution Status | Defect / Notes |
|---|---|---|---|---|---|---|
| FR-CAT-001 | P1 | `docs/09-acceptance/catalogue.feature`: The Home catalogue shall expose a Search field with the placeholder `Search` and display matching and no-match search results | `TC-UI-CAT-001` (Ready); `TC-UI-CAT-002` (Ready) | `tests/ui/catalogue.spec.js` — "Home Search returns matching product for Pliers"; `tests/ui/catalogue.spec.js` — "Home Search shows no-match copy for 123"; `tests/ui/e2e-browse-journey.spec.js` — "Guest searches, resets, opens Combination Pliers, checks details and quantity" | Passed | — |
| FR-CAT-002 | P1 | `docs/09-acceptance/catalogue.feature`: The Home catalogue shall expose a Search submit button | `TC-UI-CAT-003` (Ready) | `tests/ui/catalogue.spec.js` — "Home exposes Search submit button" | Passed | — |
| FR-CAT-003 | P2 | `docs/09-acceptance/catalogue.feature`: The Home catalogue shall expose an `X` search reset button that clears the search | `TC-UI-CAT-004` (Ready) | `tests/ui/e2e-browse-journey.spec.js` — "Guest searches, resets, opens Combination Pliers, checks details and quantity" | Passed | — |
| FR-CAT-004 | P2 | `docs/09-acceptance/catalogue.feature`: The Home catalogue Sort dropdown shall offer the recorded sort choices and sort by name in the selected alphabetical direction | `TC-UI-CAT-018` (Ready); `TC-UI-CAT-019` (Ready) | Not automated | Not automated | — |
| FR-CAT-005 | P2 | `docs/09-acceptance/catalogue.feature`: The Home catalogue shall expose a dual-handle Price Range slider with displayed endpoints `1` and `200` | `TC-UI-CAT-020` (Ready) | Not automated | Not automated | — |
| FR-CAT-006 | P2 | `docs/09-acceptance/catalogue.feature`: The Home catalogue shall expose a `Filters` toggle and the labels `By category:`, `By brand:`, `Sustainability:`, and `Show only eco-friendly products` | `TC-UI-CAT-005` (Ready) | Not automated | Not automated | — |
| FR-CAT-007 | P2 | `docs/09-acceptance/catalogue.feature`: The Home catalogue category filter shall expose `Hand Tools`, `Power Tools`, and `Other` with the recorded subcategory options | `TC-UI-CAT-006` (Ready) | Not automated | Not automated | — |
| FR-CAT-008 | P2 | `docs/09-acceptance/catalogue.feature`: The Home catalogue brand filter shall expose `ForgeFlex Tools` and `MightyCraft Hardware` | `TC-UI-CAT-007` (Ready) | Not automated | Not automated | — |
| FR-CAT-009 | P2 | `docs/09-acceptance/catalogue.feature`: The Home catalogue shall expose the `Show only eco-friendly products` checkbox | `TC-UI-CAT-008` (Ready) | Not automated | Not automated | — |
| FR-CAT-010 | P1 | `docs/09-acceptance/catalogue.feature`: The Home catalogue’s recorded first-page product listing and prices shall be retained as a test data snapshot, not as universal catalogue values | `TC-UI-CAT-009` (Ready) | `tests/ui/catalogue.spec.js` — "Home displays recorded first-page product snapshot" | Passed | — |
| FR-CAT-011 | P2 | `docs/09-acceptance/catalogue.feature`: The Home catalogue shall show the `Out of stock` badge for `Long Nose Pliers` in the recorded listing | `TC-UI-CAT-010` (Ready) | Not automated | Not automated | — |
| FR-CAT-012 | P3 | Missing (P3 out of B2 scope) | `TC-UI-CAT-016` (Ready) | Not automated | Not automated | — |
| FR-CAT-013 | P1 | `docs/09-acceptance/catalogue.feature`: Activating the `Combination Pliers` Home product card shall navigate to its recorded product route | `TC-UI-CAT-011` (Ready) | `tests/ui/catalogue.spec.js` — "Combination Pliers card navigates to product route"; `tests/ui/e2e-browse-journey.spec.js` — "Guest searches, resets, opens Combination Pliers, checks details and quantity" | Passed | — |
| FR-CAT-014 | P2 | `docs/09-acceptance/catalogue.feature`: The Home catalogue shall show pagination controls labelled `«`, `1`, `2`, `3`, `4`, `5`, and `»` in the recorded listing | `TC-UI-CAT-012` (Ready) | Not automated | Not automated | — |
| FR-CAT-015 | P1 | `docs/09-acceptance/catalogue.feature`: The Categories navigation shall link to Hand Tools, Power Tools, Other, Special Tools, and Rentals at their recorded routes | `TC-UI-CAT-013` (Ready) | `tests/ui/catalogue.spec.js` — "Categories menu links to all five recorded routes" | Passed | — |
| FR-CAT-016 | P1 | `docs/09-acceptance/catalogue.feature`: The Hand Tools catalogue route shall display the heading `Category: Hand Tools` | `TC-UI-CAT-014` (Ready) | `tests/ui/catalogue.spec.js` — "Hand Tools category page displays Category: Hand Tools" | Passed | — |
| FR-CAT-017 | P1 | `docs/09-acceptance/catalogue.feature`: The Power Tools catalogue route shall display the heading `Category: Power Tools` | `TC-UI-CAT-015` (Ready) | `tests/ui/catalogue.spec.js` — "Power Tools category page displays Category: Power Tools" | Passed | — |
| FR-CAT-018 | P2 | `docs/09-acceptance/catalogue.feature`: The Other catalogue route shall display the heading `Category: Other` and the recorded ECO badges | `TC-UI-CAT-023` (Ready) | Not automated | Not automated | — |
| FR-CAT-019 | P2 | `docs/09-acceptance/catalogue.feature`: The Special Tools catalogue route shall display the empty-state message `There are no products found.` | `TC-UI-CAT-024` (Ready) | Not automated | Not automated | — |
| FR-CAT-020 | P2 | `docs/09-acceptance/catalogue.feature`: The recorded category pages shall expose the Sort and Filters controls; selecting a category or brand filter individually shall display corresponding products | `TC-UI-CAT-021` (Ready); `TC-UI-CAT-022` (Ready) | Not automated | Not automated | BUG-001 (Medium; buggy build exploratory observation) |
| FR-CAT-021 | P2 | `docs/09-acceptance/catalogue.feature`: The recorded Hand Tools listing shall show `Out of stock` badges on `Long Nose Pliers` and `Claw Hammer` | `TC-UI-CAT-025` (Ready) | Not automated | Not automated | — |
| FR-CAT-022 | P3 | Missing (P3 out of B2 scope) | `TC-UI-CAT-017` (Ready) | Not automated | Not automated | — |

### 3.3 Product Details (`FR-PROD-*`)

| SRS ID | Priority | Acceptance Scenario | Test Case (`TC-*` / `CR-*`) | Automated Test(s) | Execution Status | Defect / Notes |
|---|---|---|---|---|---|---|
| FR-PROD-001 | P1 | `docs/09-acceptance/product-details.feature`: The product page at `/product/01MAS04BQC4XSCRW5ZF7W2VGVC` shall display the product name `Combination Pliers` | `TC-UI-PROD-001` (Ready) | `tests/ui/product-details.spec.js` — "Combination Pliers page displays product heading"; `tests/ui/e2e-browse-journey.spec.js` — "Guest searches, resets, opens Combination Pliers, checks details and quantity" | Passed | — |
| FR-PROD-002 | P1 | `docs/09-acceptance/product-details.feature`: The product page shall display the category badge `Pliers` | `TC-UI-PROD-002` (Ready) | `tests/ui/product-details.spec.js` — "Combination Pliers page displays Pliers category badge" | Passed | — |
| FR-PROD-003 | P1 | `docs/09-acceptance/product-details.feature`: The product page shall display the brand badge `ForgeFlex Tools` | `TC-UI-PROD-003` (Ready) | `tests/ui/product-details.spec.js` — "Combination Pliers page displays ForgeFlex Tools brand badge"; `tests/ui/e2e-browse-journey.spec.js` — "Guest searches, resets, opens Combination Pliers, checks details and quantity" | Passed | — |
| FR-PROD-004 | P1 | `docs/09-acceptance/product-details.feature`: The product page shall display the price `$14.15` | `TC-UI-PROD-004` (Ready) | `tests/ui/product-details.spec.js` — "Combination Pliers page displays $14.15 price"; `tests/ui/e2e-browse-journey.spec.js` — "Guest searches, resets, opens Combination Pliers, checks details and quantity" | Passed | — |
| FR-PROD-005 | P2 | `docs/09-acceptance/product-details.feature`: The product page shall display CO₂ rating options `A`, `B`, `C`, `D`, and `E`, with `D` highlighted | `TC-UI-PROD-005` (Ready) | Not automated | Not automated | — |
| FR-PROD-006 | P1 | `docs/09-acceptance/product-details.feature`: The product page shall display the recorded product description: `Versatile combination pliers designed for gripping, bending, and cutting wire with ease. Featuring chrome vanadium steel construction with induction-hardened cutting edges, these pliers deliver excellent grip and leverage for a wide range of tasks. The precision-machined jaws combine flat gripping surfaces with a pipe-grip section and integrated wire cutter for true multi-purpose functionality. Ergonomic bi-component handles reduce hand fatigue during extended use and provide a secure hold even with oily or gloved hands. The joint is precisely fitted to eliminate play and ensure smooth operation over thousands of cycles. Ideal for electricians, mechanics, and DIY enthusiasts tackling everyday projects around the workshop or job site.` | `TC-UI-PROD-006` (Ready) | `tests/ui/product-details.spec.js` — "Combination Pliers page displays recorded description" | Passed | — |
| FR-PROD-007 | P1 | `docs/09-acceptance/product-details.feature`: The product page shall display a product image for Combination Pliers | `TC-UI-PROD-007` (Ready) | `tests/ui/product-details.spec.js` — "Combination Pliers page displays product image" | Passed | — |
| FR-PROD-008 | P2 | `docs/09-acceptance/product-details.feature`: The product image credit shall display `Photo by Helinton Fantin on Unsplash.` | `TC-UI-PROD-008` (Ready) | Not automated | Not automated | — |
| FR-PROD-009 | P1 | `docs/09-acceptance/product-details.feature`: The Specifications section shall display `Handle Material` as `Bi-component`, `Length` as `200 mm`, `Material` as `Chrome Vanadium Steel`, `Warranty` as `2 years`, and `Weight` as `340 g` | `TC-UI-PROD-009` (Ready) | `tests/ui/product-details.spec.js` — "Combination Pliers page displays five recorded specifications"; `tests/ui/e2e-browse-journey.spec.js` — "Guest searches, resets, opens Combination Pliers, checks details and quantity" | Passed | — |
| FR-PROD-010 | P1 | `docs/09-acceptance/product-details.feature`: The Quantity input shall display the default value `1` and shall not accept a quantity below 1 | `TC-UI-PROD-010` (Ready); `TC-UI-PROD-013` (Ready) | `tests/ui/product-details.spec.js` — "Quantity input defaults to 1"; `tests/ui/product-details.spec.js` — "Quantity input does not accept value below 1"; `tests/ui/e2e-browse-journey.spec.js` — "Guest searches, resets, opens Combination Pliers, checks details and quantity" | Passed | — |
| FR-PROD-011 | P2 | `docs/09-acceptance/product-details.feature`: The Quantity control shall expose a decrease quantity (`-`) button that decreases the quantity | `TC-UI-PROD-015` (Ready); `TC-UI-PROD-018` (Ready) | `tests/ui/e2e-browse-journey.spec.js` — "Guest searches, resets, opens Combination Pliers, checks details and quantity" | Passed | — |
| FR-PROD-012 | P2 | `docs/09-acceptance/product-details.feature`: The Quantity control shall expose an increase quantity (`+`) button that increases quantity up to 99 | `TC-UI-PROD-014` (Ready); `TC-UI-PROD-016` (Ready) | `tests/ui/e2e-browse-journey.spec.js` — "Guest searches, resets, opens Combination Pliers, checks details and quantity" | Passed | BUG-003 (Medium; buggy build exploratory observation) |
| FR-PROD-013 | P2 | `docs/09-acceptance/product-details.feature`: The Quantity control shall expose an editable Quantity input and display validation when quantity exceeds 99 | `TC-UI-PROD-017` (Ready) | Not automated | Not automated | — |
| FR-PROD-014 | P1 | `docs/09-acceptance/product-details.feature`: The product page shall expose an `Add to cart` button and show visible confirmation when activated | `TC-UI-PROD-019` (Blocked) | Not automated | Blocked | BUG-002 (Medium; buggy build exploratory observation; TC-UI-PROD-019 Blocked) |
| FR-PROD-015 | P2 | `docs/09-acceptance/product-details.feature`: The product page shall expose an `Add to favourites` button | `TC-UI-PROD-020` (Ready) | Not automated | Not automated | — |
| FR-PROD-016 | P2 | `docs/09-acceptance/product-details.feature`: The product page shall expose a `Compare` button | `TC-UI-PROD-021` (Ready) | Not automated | Not automated | — |
| FR-PROD-017 | P2 | `docs/09-acceptance/product-details.feature`: The Related products section shall display cards for `Pliers`, `Bolt Cutters`, `Long Nose Pliers`, and `Slip Joint Pliers`, each with a `More information` link | `TC-UI-PROD-011` (Ready) | `tests/ui/e2e-browse-journey.spec.js` — "Guest searches, resets, opens Combination Pliers, checks details and quantity" | Passed | — |
| FR-PROD-018 | P2 | `docs/09-acceptance/product-details.feature`: The Related products cards shall display a product image for each of the four recorded related products | `TC-UI-PROD-012` (Ready) | Not automated | Not automated | — |
| FR-PROD-019 | P2 | `docs/09-acceptance/product-details.feature`: Each Related products `More information` link shall navigate to that product's recorded route | `TC-UI-PROD-022` (Ready) | Not automated | Not automated | — |

### 3.4 Cart and Checkout (`FR-CHECK-*`)

| SRS ID | Priority | Acceptance Scenario | Test Case (`TC-*` / `CR-*`) | Automated Test(s) | Execution Status | Defect / Notes |
|---|---|---|---|---|---|---|
| FR-CHECK-001 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Cart page shall be available at `/checkout` and show the four checkout step labels `1 CART`, `2 SIGN IN`, `3 BILLING ADDRESS`, and `4 PAYMENT` | `TC-UI-CHECK-001` (Ready) | Not automated | Not automated | — |
| FR-CHECK-002 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Cart table shall display the column headers `Item`, `Quantity`, `Price`, and `Total` | `TC-UI-CHECK-002` (Ready) | Not automated | Not automated | — |
| FR-CHECK-003 | P1 | `docs/09-acceptance/cart-checkout.feature`: The recorded cart row is a test data snapshot showing `Combination Pliers`, quantity `1`, price `$14.15`, and total `$14.15`; these values are not universal cart rules | `TC-UI-CHECK-003` (Ready) | Not automated | Not automated | — |
| FR-CHECK-004 | P1 | `docs/09-acceptance/cart-checkout.feature`: The recorded cart summary is a test data snapshot showing `Total` and `$14.15`; the amount is not a universal cart rule | `TC-UI-CHECK-004` (Ready) | Not automated | Not automated | — |
| FR-CHECK-005 | P1 | `docs/09-acceptance/cart-checkout.feature`: The recorded cart row shall expose a Quantity input | `TC-UI-CHECK-005` (Ready) | Not automated | Not automated | — |
| FR-CHECK-006 | P1 | `docs/09-acceptance/cart-checkout.feature`: The recorded cart row shall expose a red Remove item (`x`) button that removes the item with visible feedback | `TC-UI-CHECK-029` (Blocked) | Not automated | Blocked | — |
| FR-CHECK-007 | P2 | `docs/09-acceptance/cart-checkout.feature`: The Cart page shall expose a `Continue Shopping` button | `TC-UI-CHECK-006` (Ready) | Not automated | Not automated | — |
| FR-CHECK-008 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Cart page shall expose a `Proceed to checkout` button | `TC-UI-CHECK-007` (Ready) | Not automated | Not automated | — |
| FR-CHECK-009 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Sign In checkout step shall expose `Sign in` and `Continue as Guest` tabs | `TC-UI-CHECK-008` (Ready) | Not automated | Not automated | — |
| FR-CHECK-010 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Sign in tab shall display required `Email address *` and `Password *` fields | `TC-UI-CHECK-009` (Ready) | Not automated | Not automated | — |
| FR-CHECK-011 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Sign in tab shall expose a `Login` submit button | `TC-UI-CHECK-010` (Ready) | Not automated | Not automated | — |
| FR-CHECK-012 | P2 | `docs/09-acceptance/cart-checkout.feature`: The Sign in tab shall provide a `Register your account` link to `/auth/register` | `TC-UI-CHECK-011` (Ready) | Not automated | Not automated | — |
| FR-CHECK-013 | P2 | `docs/09-acceptance/cart-checkout.feature`: The Sign in tab shall provide a `Forgot your Password?` link to `/auth/forgot-password` | `TC-UI-CHECK-012` (Ready) | Not automated | Not automated | — |
| FR-CHECK-014 | P1 | `docs/09-acceptance/cart-checkout.feature`: The logged-in Sign In step shall display `Hello Jane Doe, you are already logged in. You can proceed to checkout.` | None (`CR-FR-CHECK-014-01` — Coverage Record only) | Not automated | Not automated | — |
| FR-CHECK-015 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Continue as Guest tab shall display the heading `Continue as Guest` and helper text `Checkout without creating an account` | `TC-UI-CHECK-013` (Ready) | Not automated | Not automated | — |
| FR-CHECK-016 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Continue as Guest tab shall display a required `Email address *` field | `TC-UI-CHECK-014` (Ready) | Not automated | Not automated | — |
| FR-CHECK-017 | P1 | `docs/09-acceptance/cart-checkout.feature`: Submitting Continue as Guest with Email address empty shall display `Email is required` | `TC-UI-CHECK-015` (Ready) | Not automated | Not automated | — |
| FR-CHECK-018 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Continue as Guest tab shall display a required `First name *` field | `TC-UI-CHECK-016` (Ready) | Not automated | Not automated | — |
| FR-CHECK-019 | P1 | `docs/09-acceptance/cart-checkout.feature`: Submitting Continue as Guest with First name empty shall display `First name is required` | `TC-UI-CHECK-017` (Ready) | Not automated | Not automated | — |
| FR-CHECK-020 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Continue as Guest tab shall display a required `Last name *` field | `TC-UI-CHECK-018` (Ready) | Not automated | Not automated | — |
| FR-CHECK-021 | P1 | `docs/09-acceptance/cart-checkout.feature`: Submitting Continue as Guest with Last name empty shall display `Last name is required` | `TC-UI-CHECK-019` (Ready) | Not automated | Not automated | — |
| FR-CHECK-022 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Sign In step shall expose a `Continue as Guest` submit button that appears disabled when the guest form is invalid | `TC-UI-CHECK-034` (Ready) | Not automated | Not automated | — |
| FR-CHECK-023 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Billing Address step shall display the heading `Billing Address` | `TC-UI-CHECK-020` (Ready) | Not automated | Not automated | — |
| FR-CHECK-024 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Billing Address step shall display a required Country field with the placeholder `Your country *` | `TC-UI-CHECK-021` (Ready) | Not automated | Not automated | — |
| FR-CHECK-025 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Billing Address step shall display a required Postal code field with the placeholder `Your Postcode *` | `TC-UI-CHECK-022` (Ready) | Not automated | Not automated | — |
| FR-CHECK-026 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Billing Address step shall display a required House number field with the placeholder `e.g. 42 *` | `TC-UI-CHECK-023` (Ready) | Not automated | Not automated | — |
| FR-CHECK-027 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Billing Address step shall display a required Street field with the recorded text `Test street 98` | `TC-UI-CHECK-024` (Ready) | Not automated | Not automated | — |
| FR-CHECK-028 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Billing Address step shall display a required City field with the recorded text `Vienna` | `TC-UI-CHECK-025` (Ready) | Not automated | Not automated | — |
| FR-CHECK-029 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Billing Address step shall display a required State field with the placeholder `State *` | `TC-UI-CHECK-026` (Ready) | Not automated | Not automated | — |
| FR-CHECK-030 | P2 | `docs/09-acceptance/cart-checkout.feature`: The Billing Address step shall display `Enter country, postal code and house number. We will fill in the rest automatically.` below the Country field | `TC-UI-CHECK-035` (Ready) | Not automated | Not automated | — |
| FR-CHECK-031 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Billing Address step shall expose a `Proceed to checkout` button that appears disabled when required fields are empty | `TC-UI-CHECK-027` (Ready) | Not automated | Not automated | — |
| FR-CHECK-032 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Payment step shall display the heading `Payment` | `TC-UI-CHECK-028` (Ready) | Not automated | Not automated | — |
| FR-CHECK-033 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Payment step shall expose the recorded payment choices, including `Buy Now Pay Later`, and selecting it shall expose monthly installment choices | `TC-UI-CHECK-030` (Ready); `TC-UI-CHECK-031` (Ready) | Not automated | Not automated | — |
| FR-CHECK-034 | P1 | `docs/09-acceptance/cart-checkout.feature`: The no-payment-method validation state shall display `Payment method is required.` | `TC-UI-CHECK-032` (Ready) | Not automated | Not automated | — |
| FR-CHECK-035 | P1 | `docs/09-acceptance/cart-checkout.feature`: The Payment step shall expose a `Check payment` button that appears disabled when no payment method is selected | `TC-UI-CHECK-033` (Ready) | Not automated | Not automated | — |

### 3.5 Customer Account (`FR-ACCOUNT-*`)

| SRS ID | Priority | Acceptance Scenario | Test Case (`TC-*` / `CR-*`) | Automated Test(s) | Execution Status | Defect / Notes |
|---|---|---|---|---|---|---|
| FR-ACCOUNT-001 | P1 | `docs/09-acceptance/customer-account.feature`: The My account page shall be available at `/account` and display the heading `My account` | `TC-UI-ACCOUNT-001` (Blocked) | `tests/authenticated/account-identity.spec.js` — "Authenticated session belongs to the expected user in UI and GET /users/me" | Passed | — |
| FR-ACCOUNT-002 | P2 | `docs/09-acceptance/customer-account.feature`: The My account page shall display `Here you can manage your profile, favorites and orders.` | `TC-UI-ACCOUNT-002` (Blocked) | Not automated | Blocked | — |
| FR-ACCOUNT-003 | P1 | `docs/09-acceptance/customer-account.feature`: The authenticated account menu shall display the user name `Jack Howe` | `TC-UI-ACCOUNT-003` (Blocked) | Not automated | Blocked | BUG-005 (Medium; buggy build exploratory observation; TC-UI-ACCOUNT-003 Blocked) |
| FR-ACCOUNT-004 | P2 | `docs/09-acceptance/customer-account.feature`: The My account page shall provide a `Favorites` link to `/account/favorites` | `TC-UI-ACCOUNT-004` (Blocked) | Not automated | Blocked | — |
| FR-ACCOUNT-005 | P2 | `docs/09-acceptance/customer-account.feature`: The My account page shall provide a `Profile` link to `/account/profile` | `TC-UI-ACCOUNT-005` (Blocked) | Not automated | Blocked | — |
| FR-ACCOUNT-006 | P2 | `docs/09-acceptance/customer-account.feature`: The My account page shall provide an `Invoices` link to `/account/invoices` | `TC-UI-ACCOUNT-006` (Blocked) | Not automated | Blocked | — |
| FR-ACCOUNT-007 | P2 | `docs/09-acceptance/customer-account.feature`: The My account page shall provide a `Messages` link to `/account/messages` | `TC-UI-ACCOUNT-007` (Blocked) | Not automated | Blocked | — |

### 3.6 Contact (`FR-CONTACT-*`)

| SRS ID | Priority | Acceptance Scenario | Test Case (`TC-*` / `CR-*`) | Automated Test(s) | Execution Status | Defect / Notes |
|---|---|---|---|---|---|---|
| FR-CONTACT-001 | P1 | `docs/09-acceptance/contact.feature`: The Contact page shall be available at `/contact` and display the heading `Contact` | `TC-UI-CONTACT-001` (Ready) | `tests/ui/contact.spec.js` — "Contact page displays Contact heading" | Passed | — |
| FR-CONTACT-002 | P2 | `docs/09-acceptance/contact.feature`: The Contact page shall display `Hello Jane Doe, please fill out this form to submit your message.` | `TC-UI-CONTACT-002` (Ready) | Not automated | Not automated | — |
| FR-CONTACT-003 | P1 | `docs/09-acceptance/contact.feature`: The Contact form shall expose a required Subject dropdown with the default option `Select a subject *` | `TC-UI-CONTACT-003` (Ready) | `tests/ui/contact.spec.js` — "Contact Subject dropdown defaults to Select a subject *" | Passed | — |
| FR-CONTACT-004 | P2 | `docs/09-acceptance/contact.feature`: The Subject dropdown shall offer `Customer service`, `Webmaster`, `Return`, `Payments`, `Warranty`, and `Status of my order` | `TC-UI-CONTACT-004` (Ready) | Not automated | Not automated | — |
| FR-CONTACT-005 | P1 | `docs/09-acceptance/contact.feature`: Submitting the Contact form without selecting a Subject shall display `Subject is required` | `TC-UI-CONTACT-005` (Ready) | `tests/ui/contact.spec.js` — "Contact rejects empty Subject submission" | Passed | — |
| FR-CONTACT-006 | P1 | `docs/09-acceptance/contact.feature`: The Contact form shall expose the required `Message *` textarea | `TC-UI-CONTACT-006` (Ready) | `tests/ui/contact.spec.js` — "Contact exposes required Message * textarea" | Passed | — |
| FR-CONTACT-007 | P1 | `docs/09-acceptance/contact.feature`: Submitting the Contact form with Message empty shall display `Message is required` | `TC-UI-CONTACT-007` (Ready) | `tests/ui/contact.spec.js` — "Contact rejects empty Message submission" | Passed | — |
| FR-CONTACT-008 | P2 | `docs/09-acceptance/contact.feature`: The Contact form shall expose an optional Attachment file input and enforce the observed text/non-text file outcomes | `TC-UI-CONTACT-011` (Blocked); `TC-UI-CONTACT-012` (Blocked) | Not automated | Blocked | — |
| FR-CONTACT-009 | P2 | `docs/09-acceptance/contact.feature`: The Contact form shall display the attachment helper text `Only files with the txt extension are allowed, and files must be 0kb.` | `TC-UI-CONTACT-009` (Ready) | Not automated | Not automated | — |
| FR-CONTACT-010 | P2 | `docs/09-acceptance/contact.feature`: The Contact form shall expose a `Browse...` control for Attachment selection | `TC-UI-CONTACT-010` (Ready) | Not automated | Not automated | — |
| FR-CONTACT-011 | P1 | `docs/09-acceptance/contact.feature`: The Contact form shall expose a `Send` submit button | `TC-UI-CONTACT-008` (Ready) | `tests/ui/contact.spec.js` — "Contact exposes Send submit button" | Passed | — |

## 4. API Requirements Traceability Matrix (`API-001`–`API-017`)

Static OpenAPI contract tests (`tests/api/openapi-contract.spec.js`) and runtime API tests (`tests/api/authentication-api.spec.js`, `tests/api/products-api.spec.js`, `tests/api/reference-api.spec.js`) are counted together as API automation.


### 4.1 API Contract & Runtime Automation (`API-*`)

| SRS ID | Priority | Acceptance Scenario | Test Case (`TC-*` / `CR-*`) | Automated Test(s) | Execution Status | Defect / Notes |
|---|---|---|---|---|---|---|
| API-001 | P1 | `docs/09-acceptance/api-contract.feature`: `POST /users/login` shall accept a JSON request with required `email` and `password` fields and document response `200` with `access_token`, `token_type`, and `expires_in`. Related to FR-AUTH-029, FR-AUTH-031 | None (`CR-API-001-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents POST /users/login contract"; `tests/api/authentication-api.spec.js` — "API login authorizes the documented current-user read" | Passed | — |
| API-002 | P1 | `docs/09-acceptance/api-contract.feature`: `POST /users/register` shall accept a JSON request requiring `first_name`, `last_name`, `email`, and `password`, and document response `201` with a `UserResponse` body. Related to FR-AUTH-008 | None (`CR-API-002-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents POST /users/register contract" | Passed | — |
| API-003 | P1 | `docs/09-acceptance/api-contract.feature`: `GET /users/me` shall require the `apiAuth` bearer security scheme and document `200` with a `UserResponse` body and `401` status. Related to FR-AUTH-030 and FR-ACCOUNT-001 | None (`CR-API-003-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents GET /users/me bearer contract"; `tests/api/authentication-api.spec.js` — "API login authorizes the documented current-user read"; `tests/api/authentication-api.spec.js` — "GET /users/me without bearer token returns 401" | Passed | — |
| API-004 | P1 | `docs/09-acceptance/api-contract.feature`: `GET /products` shall document optional query parameters `by_brand`, `by_category`, `is_rental`, `between`, `sort`, and `page`, and a `200` paginated response with `current_page`, `data`, `from`, `last_page`, `per_page`, `to`, and `total`. Related to FR-CAT-004, FR-CAT-007, and FR-CAT-010 | None (`CR-API-004-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents GET /products query params and pagination"; `tests/api/products-api.spec.js` — "GET /products returns a documented response shape"; `tests/api/products-api.spec.js` — "GET /products supports page query parameter"; `tests/api/products-api.spec.js` — "GET /products supports sort query parameter" | Passed | — |
| API-005 | P1 | `docs/09-acceptance/api-contract.feature`: `GET /products/search` shall document required query parameter `q`, optional query parameter `page`, and a `200` paginated response. Related to FR-CAT-001 | None (`CR-API-005-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents GET /products/search contract"; `tests/api/products-api.spec.js` — "GET /products/search returns matching products for Pliers"; `tests/api/products-api.spec.js` — "GET /products/search returns empty data for no-match query" | Passed | — |
| API-006 | P1 | `docs/09-acceptance/api-contract.feature`: `GET /products/{productId}` shall document required path parameter `productId` and a `200` `ProductResponse` containing the documented product properties. Related to FR-PROD-001, FR-PROD-004, FR-PROD-006, and FR-PROD-007 | None (`CR-API-006-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents GET /products/{productId} contract"; `tests/api/products-api.spec.js` — "GET /products/{productId} returns documented product details" | Passed | — |
| API-007 | P2 | `docs/09-acceptance/api-contract.feature`: `GET /products/{productId}/specs` shall document required path parameter `productId` and a `200` array of product specification objects. Related to FR-PROD-009 | None (`CR-API-007-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents GET /products/{productId}/specs contract"; `tests/api/products-api.spec.js` — "GET /products/{productId}/specs returns specs array" | Passed | — |
| API-008 | P1 | `docs/09-acceptance/api-contract.feature`: `POST /carts` shall document response `201` with a string `id` property | None (`CR-API-008-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents POST /carts contract" | Passed | — |
| API-009 | P1 | `docs/09-acceptance/api-contract.feature`: `POST /carts/{id}` shall require path parameter `id` and JSON body fields `product_id` and `quantity`, and document response `200` with string property `result`. Related to FR-PROD-014 and FR-CHECK-003 | None (`CR-API-009-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents POST /carts/{id} contract" | Passed | — |
| API-010 | P1 | `docs/09-acceptance/api-contract.feature`: `GET /carts/{cartId}` shall document required path parameter `cartId` and response `200` with a string `id` property | None (`CR-API-010-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents GET /carts/{cartId} contract" | Passed | — |
| API-011 | P1 | `docs/09-acceptance/api-contract.feature`: `PUT /carts/{cartId}/product/quantity` shall require path parameter `cartId` and JSON body fields `product_id` and `quantity`. Related to FR-CHECK-005 | None (`CR-API-011-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents PUT /carts/{cartId}/product/quantity contract" | Passed | — |
| API-012 | P1 | `docs/09-acceptance/api-contract.feature`: `DELETE /carts/{cartId}/product/{productId}` shall document required string path parameters `cartId` and `productId` and response `204`. Related to FR-CHECK-006 | None (`CR-API-012-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents DELETE /carts/{cartId}/product/{productId} contract" | Passed | — |
| API-013 | P2 | `docs/09-acceptance/api-contract.feature`: `POST /favorites` shall require `apiAuth` bearer security and document a JSON request property `product_id`, response `200` properties `product_id`, `user_id`, and `id`, and `401` status. Related to FR-PROD-015 and FR-ACCOUNT-004 | None (`CR-API-013-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents POST /favorites bearer contract" | Passed | — |
| API-014 | P2 | `docs/09-acceptance/api-contract.feature`: `GET /invoices` shall require `apiAuth`, document optional integer query parameter `page`, and document `200` as a paginated invoice response and `401` status. Related to FR-ACCOUNT-006 | None (`CR-API-014-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents GET /invoices bearer contract"; `tests/api/reference-api.spec.js` — "GET /invoices without bearer token returns 401" | Passed | — |
| API-015 | P1 | `docs/09-acceptance/api-contract.feature`: `POST /invoices/guest` shall document request fields `billing_street`, `billing_city`, `billing_state`, `billing_country`, `billing_postal_code`, `payment_method`, `payment_details`, `cart_id`, `guest_email`, `guest_first_name`, and `guest_last_name`, and response `200` as `InvoiceResponse`. Related to FR-CHECK-015, FR-CHECK-024, and FR-CHECK-033 | None (`CR-API-015-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents POST /invoices/guest contract" | Passed | — |
| API-016 | P2 | `docs/09-acceptance/api-contract.feature`: `GET /users/logout` shall require `apiAuth` bearer security and document response `200` with string property `message`, example `Successfully logged out`, and `401` status | None (`CR-API-016-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents GET /users/logout bearer contract"; `tests/api/reference-api.spec.js` — "GET /users/logout without bearer token returns 401" | Passed | — |
| API-017 | P2 | `docs/09-acceptance/api-contract.feature`: `POST /messages` shall document a required JSON request body referencing `ContactRequest` and a `200` response with boolean property `success` | None (`CR-API-017-01` — Coverage Record only) | `tests/api/openapi-contract.spec.js` — "OpenAPI documents POST /messages contract" | Passed | — |

## 5. Non-Functional Requirements Traceability Matrix (`NFR-001`–`NFR-011`)


### 5.1 Non-Functional Requirements (`NFR-*`)

| SRS ID | Priority | Acceptance Scenario | Test Case (`TC-*` / `CR-*`) | Automated Test(s) | Execution Status | Defect / Notes |
|---|---|---|---|---|---|---|
| NFR-001 | P1 | `docs/09-acceptance/non-functional.feature`: [verify] On the agreed baseline client and network, Home (`/`), Login (`/auth/login`), Combination Pliers (`/product/01MAS04BQC4XSCRW5ZF7W2VGVC`), Cart (`/checkout`), My account (`/account`), and Contact (`/contact`) shall each reach First Contentful Paint within 3 seconds at the 95th percentile over 30 cold navigations per page | None (`CR-NFR-001-01` — Coverage Record only) | Not automated | Not automated | — |
| NFR-002 | P1 | `docs/09-acceptance/non-functional.feature`: [verify] Each of the 17 selected in-scope API operations in Section 4 shall respond within 2 seconds at the 95th percentile under 10 concurrent clients | None (`CR-NFR-002-01` — Coverage Record only) | Not automated | Not automated | — |
| NFR-003 | P1 | `docs/09-acceptance/non-functional.feature`: [verify] The customer application and API shall each have monthly availability of at least 99.5% | None (`CR-NFR-003-01` — Coverage Record only) | Not automated | Not automated | — |
| NFR-004 | P1 | `docs/09-acceptance/non-functional.feature`: [verify] Under a 10-client, 30-minute representative customer-journey run, at least 99% of requests shall complete without an unexpected HTTP 5xx response or unhandled client error | None (`CR-NFR-004-01` — Coverage Record only) | Not automated | Not automated | — |
| NFR-005 | P1 | `docs/09-acceptance/non-functional.feature`: [verify] The bounded P1 browser smoke suite shall pass in the supported versions of Chromium, Firefox, and WebKit. Its current evidence-supported coverage is: (a) guest Login page and empty-field validation (FR-AUTH-001–003); (b) Home Search control and Combination Pliers route (FR-CAT-001, FR-CAT-013); (c) recorded Cart state and Continue as Guest empty-field validation (FR-CHECK-001–004, FR-CHECK-009, FR-CHECK-015–022); and (d) Contact required-field validation (FR-CONTACT-001, FR-CONTACT-003, FR-CONTACT-005–007). This is a bounded smoke set, not every P1 requirement or a successful purchase journey | None (`CR-NFR-005-01` — Coverage Record only) | Not automated | Not automated | — |
| NFR-006 | P2 | `docs/09-acceptance/non-functional.feature`: [verify] The agreed customer pages shall have no serious or critical violations reported by the approved automated accessibility scan, and the listed P1 smoke-suite controls shall be operable by keyboard. This target does not claim full WCAG 2.2 Level AA conformance | None (`CR-NFR-006-01` — Coverage Record only) | `tests/ui/accessibility.spec.js` — "Home page has no serious or critical axe violations"; `tests/ui/accessibility.spec.js` — "Login page has no serious or critical axe violations"; `tests/ui/accessibility.spec.js` — "Registration page has no serious or critical axe violations"; `tests/ui/accessibility.spec.js` — "Combination Pliers page has no serious or critical axe violations"; `tests/ui/accessibility.spec.js` — "Contact page has no serious or critical axe violations" | Failed | B6-A11Y-001..004 (Serious/Critical external Toolshop UI defects) |
| NFR-007 | P1 | `docs/09-acceptance/non-functional.feature`: [verify] All customer application and API connections shall negotiate TLS 1.2 or higher | None (`CR-NFR-007-01` — Coverage Record only) | Not automated | Not automated | — |
| NFR-008 | P1 | `docs/09-acceptance/non-functional.feature`: [verify] After `GET /users/logout`, a previously issued access token shall no longer authorize protected API requests within 60 seconds | None (`CR-NFR-008-01` — Coverage Record only) | Not automated | Not automated | — |
| NFR-009 | P2 | `docs/09-acceptance/non-functional.feature`: [verify] At least 99.9% of successfully created invoices shall remain retrievable by their documented `id` for 30 days after creation | None (`CR-NFR-009-01` — Coverage Record only) | Not automated | Not automated | — |
| NFR-010 | P2 | `docs/09-acceptance/non-functional.feature`: [verify] Following a declared service outage, the customer application and API shall be restored within 4 hours with no more than 15 minutes of committed data loss | None (`CR-NFR-010-01` — Coverage Record only) | Not automated | Not automated | — |
| NFR-011 | P2 | `docs/09-acceptance/non-functional.feature`: [verify] At 100 concurrent customer sessions, the primary page and API response targets in NFR-001 and NFR-002 shall remain satisfied for 30 minutes | None (`CR-NFR-011-01` — Coverage Record only) | Not automated | Not automated | — |

## 6. Supplemental, Infrastructure, and Starter Tests (Non-SRS)

| Test File | Test Title(s) | Scope / Traceability | Execution Status |
|---|---|---|---|
| `tests/ui/isolation.spec.js` | "Separate browser contexts do not leak search or login form input" | ADR-0002 browser-context isolation (non-SRS) | Passed (B6: 1/1) |
| `tests/api/reference-api.spec.js` | "[supplemental] GET /brands returns a documented list response" | Supplemental OpenAPI `GET /brands` (non-SRS) | Passed (B6: 1/1) |
| `tests/api/favorites-isolation-api.spec.js` | "[supplemental] Two accounts receive their own favorites collection state" | Supplemental OpenAPI `getFavorites` (`B6-R1-002`, non-SRS) | Passed (B6: 1/1) |
| `tests/api/test-data-lifecycle.spec.js` | 6 local lifecycle registry tests | B5-D2 Phase 1 / ADR-0002 local framework (non-SRS) | Passed (B6: 6/6) |
| `tests/auth.setup.js` | "authenticate Toolshop test account through the UI" | Opt-in `auth-setup` project prerequisite | Passed (B6: 1/1) |
| `tests/example.spec.js` | "has title"; "get started link" | Playwright starter tests (`playwright.dev`, non-SRS) | Not run in B6 toolshop totals |

## 7. Coverage Gaps, Blocked Cases, and Unautomated Requirements

### 7.1 P1 Requirements Without Automated Tests (41 total: 34 FR + 7 NFR)

- **34 P1 Functional (`FR-*`):**

  - **29 with `Ready` manual `TC-UI-CHECK-*` but not automated:** `FR-CHECK-001`–`005`, `FR-CHECK-008`–`011`, `FR-CHECK-015`–`029`, `FR-CHECK-031`–`035`.

  - **3 with `Blocked` manual `TC-*` and not automated:** `FR-PROD-014` (`TC-UI-PROD-019`), `FR-CHECK-006` (`TC-UI-CHECK-029`), `FR-ACCOUNT-003` (`TC-UI-ACCOUNT-003`).

  - **2 with `CR-*` only (no `TC-*`) and not automated:** `FR-AUTH-028` (`[verify]`), `FR-CHECK-014`.

- **7 P1 Non-Functional (`NFR-*`, all `[verify]`):** `NFR-001`–`005`, `NFR-007`, `NFR-008`.


### 7.2 P1 Requirements Automated Without a `Ready` `TC-*` (15 total: 3 FR + 12 API)

- **`FR-AUTH-029`, `FR-AUTH-030`:** `CR-*` only in `docs/10-test-cases.csv`; automated via opt-in `tests/authenticated/account-identity.spec.js`.

- **`FR-ACCOUNT-001`:** `TC-UI-ACCOUNT-001` marked `Blocked` in `docs/10-test-cases.csv`; automated via opt-in `tests/authenticated/account-identity.spec.js`.

- **`API-001`–`API-006`, `API-008`–`API-012`, `API-015` (12 P1 API):** `CR-API-*` only in `docs/10-test-cases.csv`; automated via `tests/api/openapi-contract.spec.js` (plus runtime API tests for `API-001`, `API-003`, `API-004`, `API-005`, `API-006`).


### 7.3 Blocked Test Cases in `docs/10-test-cases.csv` (11 total: 4 P1 + 7 P2)

- **P1 Blocked (4):** `TC-UI-PROD-019` (`FR-PROD-014`), `TC-UI-CHECK-029` (`FR-CHECK-006`), `TC-UI-ACCOUNT-001` (`FR-ACCOUNT-001`), `TC-UI-ACCOUNT-003` (`FR-ACCOUNT-003`).

- **P2 Blocked (7):** `TC-UI-AUTH-028` (`FR-AUTH-033`), `TC-UI-AUTH-029` (`FR-AUTH-034`), `TC-UI-PROD-020` (`FR-PROD-015`), `TC-UI-PROD-021` (`FR-PROD-016`), `TC-UI-CHECK-030` (`FR-CHECK-007`), `TC-UI-CONTACT-008` (`FR-CONTACT-008`), `TC-UI-CONTACT-010` (`FR-CONTACT-010`).


## 8. Defect References and Known Inconsistencies

### 8.1 Defect References

- `BUG-001` (`FR-CAT-020`, `TC-UI-CAT-021`): Grinder category filter returns no products on Power Tools page (manual exploratory observation on buggy build).

- `BUG-002` (`FR-PROD-014`, `TC-UI-PROD-019` Blocked): Incorrect error notification after successful Add to cart (manual exploratory observation on buggy build).

- `BUG-003` (`FR-PROD-012`, `TC-UI-PROD-014`): Combination Pliers quantity increment button does not increase quantity (manual exploratory observation on buggy build).

- `BUG-004` (Coverage gap — no SRS ID or test case): Home navigation link opens Contact page on buggy build.

- `BUG-005` (`FR-ACCOUNT-003`, `TC-UI-ACCOUNT-003` Blocked): Signed-in account menu displays `User Data not found` instead of recorded username (manual exploratory observation on buggy build).

- `B6-A11Y-001`–`B6-A11Y-004` (`NFR-006`, `tests/ui/accessibility.spec.js`): Four external Toolshop UI accessibility defects causing `0/5` axe tests to pass.


### 8.2 Known Inconsistencies

1. **Missing `docs/11-execution-report.md`:** Formal execution report is absent; execution statuses rely on `docs/00-ai-usage-log.md`, `docs/00-ai-review-log.md`, and `test-results/.last-run.json`.

2. **`FR-PROD-009` spacing (`B6-R1-001`):** `docs/01-srs.md` specifies `200 mm`, `2 years`, `340 g`, whereas `tests/ui/product-details.spec.js` asserts `200mm`, `2years`, `340g` (owner-approved in `docs/00-ai-review-log.md`; SRS unchanged).

3. **`FR-ACCOUNT-001` (`TC-UI-ACCOUNT-001`):** Marked `Blocked` in `docs/10-test-cases.csv`, yet automated in opt-in `tests/authenticated/account-identity.spec.js`.

4. **`FR-ACCOUNT-003` (`Jack Howe`):** Hardcoded in SRS/CSV, whereas `account-identity.spec.js` checks `TOOLSHOP_USER_DISPLAY_NAME` (`[verify]`).

5. **Buggy build product route:** `docs/12-defect-summary.md` (`BUG-002`, `BUG-003`) observes `/product/1` vs `/product/01MAS04BQC4XSCRW5ZF7W2VGVC` in SRS/tests.

