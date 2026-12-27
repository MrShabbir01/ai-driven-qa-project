# Live Toolshop UI Locator Verification

## Scope and execution

The normal application at `https://practicesoftwaretesting.com` was inspected with the installed Playwright Test 1.66.1 and Chromium. Browser contexts were fresh and non-persistent; no saved authentication state was loaded or written. All page interaction was through the UI. No direct API calls, tests, B6 suites, source/configuration changes, account creation, or cart/product mutations were performed.

One login verification was authorized. Credentials were loaded from the existing local `.env`, used only in the login form, and were not printed or recorded. The single submit did not leave `/auth/login`; no successful login or authenticated account label was observed. The attempt was not repeated. The reason for the outcome was not established. No screenshots were captured; the live DOM and locator observations below were sufficient, and no authenticated image was retained.

Before this report was created, `git status --short --branch` showed:

```text
## main...origin/main [gone]
 M .env.example
 M AGENTS.md
 M docs/00-ai-usage-log.md
 M playwright.config.js
?? src/
```

These pre-existing changes were preserved. This report is the only repository file created for this task.

## Evidence classification

- **Live observations** below are from the normal application during this inspection, not from the buggy version.
- **Specification facts** are identified by SRS IDs and test-case IDs; they are not treated as proof of current live behavior.
- **Prior-session evidence** is identified separately and is not represented as a current live observation.
- **Unverified** means the required page state or action was not reached, or the necessary interaction was outside this task's authorization.

## Observed pages and behavior

| Area | Observed URL and title | Live observation |
|---|---|---|
| Home | `https://practicesoftwaretesting.com/` — `Practice Software Testing - Toolshop - v5.0` | The first-page listing displayed nine product cards. `Search` accepted `Pliers`; after the list rendered, four matching cards were visible. The `Categories` menu exposed five links, each observed once. Header links included Home `/`, Contact `/contact`, and Sign in `/auth/login`. A separate logo link also targeted `/` but had no visible link text. |
| Login | `https://practicesoftwaretesting.com/auth/login` — `Login - Practice Software Testing - Toolshop - v5.0` | Reached by the Home `Sign in` link. Email and password controls, Google sign-in button, Login submit, registration link, and password-recovery link were present. The email/password accessible names included a required asterisk; their observed placeholders were `Your email` and `Your password`. |
| Login verification | Remained at `/auth/login` after the one authorized submit | No redirect to `/account` and no authenticated name/menu were observed. The response reason was not determined; no second attempt was made. |
| Registration | `https://practicesoftwaretesting.com/auth/register` — `Register - Practice Software Testing - Toolshop - v5.0` | Reached through `Register your account`. The form heading was `Customer registration`. Fields were empty and no validation alerts were initially visible. The form was not filled or submitted. |
| Combination Pliers | Reached by activating the Home product link; `https://practicesoftwaretesting.com/product/01MAS04BQC4XSCRW5ZF7W2VGVC` — `Combination Pliers - Practice Software Testing - Toolshop - v5.0` | The page showed the `Combination Pliers` heading, `$14.15`, `Pliers`, `ForgeFlex Tools`, quantity `1`, specifications, and product controls. No stock-status text was found on the product page. No product controls were activated. |
| Pliers | Reached by activating the Home product link; `https://practicesoftwaretesting.com/product/01MAS04BQF0GSKTNMXN2FDR5Q5` — `Pliers - Practice Software Testing - Toolshop - v5.0` | The page showed heading `Pliers` and price `$12.01`. No product controls were activated. |
| Cart, guest context | Directly opened at `https://practicesoftwaretesting.com/checkout`; generic title `Practice Software Testing - Toolshop - v5.0` | The visible page contained application chrome and a `Sign in` link, but no Cart heading/stepper, table headers, rows, quantity control, remove control, or checkout buttons. This is **not evidence that the cart is empty**; the Cart content/state was not rendered in this fresh guest context. No cart control was activated. |

The current page title identifies the site as Toolshop v5.0. The observed footer identified v2.5 and a build date; this version-label difference is recorded, not interpreted.

## Locator inventory

Counts are from live Playwright locators in the inspected page state. `data-test-id` was not present on the inspected controls. No CSS or XPath locators were used.

| Page / purpose | Verified candidate and observed attributes | Count / assessment |
|---|---|---|
| Home search | `getByRole('textbox', { name: 'Search' })`; placeholder `Search` | 1; verified unique |
| Home search submit | `getByRole('button', { name: 'Search', exact: true })` | 1; verified unique |
| Home search reset | `getByRole('button', { name: 'X', exact: true })` | 1; verified unique |
| Home Categories menu | `getByRole('button', { name: 'Categories', exact: true })` | 1; verified unique |
| Category destinations | Links named `Hand Tools`, `Power Tools`, `Other`, `Special Tools`, `Rentals` | Each 1; observed hrefs are respectively `/category/hand-tools`, `/category/power-tools`, `/category/other`, `/category/special-tools`, `/rentals` |
| Home Combination Pliers card | Link name matches `/Combination Pliers/`; visible card text included rating labels and `$14.15` | 1; verified unique in the rendered Home listing; live href is the current route above |
| Home product heading | `getByRole('heading', { name: 'Combination Pliers', exact: true })` | 1; verified unique in the rendered Home listing |
| Home sign-in navigation | `getByRole('link', { name: 'Sign in', exact: true })` | 1; verified unique; href `/auth/login` |
| Login heading | `getByRole('heading', { name: 'Login', exact: true })` | 1; verified unique |
| Login email | `getByPlaceholder('Your email', { exact: true })`; accessible name `Email address *` | 1; verified unique. `getByLabel('Email address', { exact: true })` returned 0 |
| Login password | `getByPlaceholder('Your password', { exact: true })`; accessible name `Password *` | 1; verified unique. `getByLabel('Password', { exact: true })` returned 0 |
| Login submit | `getByRole('button', { name: 'Login', exact: true })`; DOM element is an `input[type=submit]` with accessible name `Login` | 1; verified unique |
| Login registration/recovery | Links named `Register your account` and `Forgot your Password?` | Each 1; hrefs `/auth/register` and `/auth/forgot-password` |
| Login Google control | Button named `Sign in with Google` | 1; present; not activated |
| Login unlabeled button | Visible button had no text, `aria-label`, title, or `data-test-id` | Present; likely an icon control, but its association/purpose was not established. Locator is not recommended until the accessible name is fixed or the DOM relationship is verified. |
| Registration heading | `getByRole('heading', { name: 'Customer registration', exact: true })` | 1; verified unique |
| Registration fields | `getByLabel` exact names for First name, Last name, Country, Postal code, House number, Street, City, State, Phone, Email address, and Password | Each 1; verified unique in the initial form |
| Registration date of birth | Live accessible label `Date of Birth *`, placeholder `YYYY-MM-DD` | `getByLabel('Date of Birth')` returned 0; `getByLabel('Date of Birth *')` and `getByPlaceholder('YYYY-MM-DD')` each returned 1 |
| Registration submit | `getByRole('button', { name: 'Register', exact: true })` | 1; present; not activated |
| Registration password-related button | A visible form button had no text, `aria-label`, title, or `data-test-id` | Present; likely an icon control, but its association/purpose was not established. |
| Product heading | `getByRole('heading', { name: 'Combination Pliers', exact: true })` | 1; verified unique after Home-card navigation |
| Product category text | Existing candidate `getByText('Pliers', { exact: true })` | 2; **not unique** because `Pliers` also appears in related-product content |
| Product brand and price | Exact text `ForgeFlex Tools` and `$14.15` | Each 1; verified unique on the current Combination Pliers detail page |
| Product quantity | `getByLabel('Quantity', { exact: true })` | 1; input displayed `1` and was not changed |
| Product Specifications heading | `getByRole('heading', { name: 'Specifications', exact: true })` | 1; verified unique |
| Product controls | Buttons named `Decrease quantity`, `Increase quantity`, `Add to cart`, `Add to favourites`, and `Compare` | Each 1; present and not activated |
| Cart controls | Cart stepper, table headers/rows, quantity, remove, Continue Shopping, Proceed to checkout | 0 visible in the guest route state; no usable Cart locator was verified |

### Registration fields observed

| Accessible label | Placeholder / control | HTML required attribute |
|---|---|---|
| First name | `First name *` (`text`) | Present |
| Last name | `Your last name *` (`text`) | Present |
| Date of Birth * | `YYYY-MM-DD` (`text`) | Present |
| Country | `select`; default prompt `Your country *` | Present |
| Postal code | `Your Postcode *` (`text`) | Present |
| House number | `e.g. 42 *` (`text`) | Present |
| Street | `Your Street *` (`text`) | Present |
| City | `Your City *` (`text`) | Present |
| State | `Your State *` (`text`) | Present |
| Phone | `Your phone *` (`text`) | Present |
| Email address | `Your email *` (`text`) | Present |
| Password | `Your password` (`password`) | Not present at initial render |

## B5-A Page Object assessment

- `src/pages/home-page.js`: Search textbox/button, reset button, Categories button, and category-link role locators matched the live UI and were unique in the observed state. Its product-heading locator matched one Home heading. No test IDs were found on the inspected Home elements.
- `src/pages/login-page.js`: Placeholder locators for email/password and the role locators for Login, Register, and Forgot Password matched uniquely. The email/password label-only variants without `*` did not match; the Page Object currently uses placeholders, so those fields are correctly located. `validationMessage()` was not exercised because no login validation submission was authorized.
- `src/pages/registration-page.js`: All inspected `getByLabel` fields matched once except `dateOfBirthInput`, which uses `Date of Birth` but the live label is `Date of Birth *`. The live placeholder `YYYY-MM-DD` is unique. `validationMessage()` remains unverified because the form was not submitted. The registration form’s password input had no HTML `required` attribute at initial render, despite the feature inventory describing it as required; submission behavior was not tested.
- `src/pages/product-page.js`: Heading, brand, price, quantity, and Specifications locators matched uniquely. `categoryBadge` is ambiguous (`Pliers` count 2). Its `goto()` route is the SRS-recorded route; current live Home-card navigation uses a different route, and direct visits to the older recorded routes did not display the Combination Pliers heading during the bounded observation.
- No Cart Page Object was found among the four B5-A Page Objects inspected. No Page Object changes were made.

## Combination Pliers route discrepancy

**Specification facts:**

- `FR-CAT-013` and `TC-UI-CAT-011` record the Home card route `/product/01MAF492C9PH2PM2R6V3N749TP` (`docs/01-srs.md:151`; `docs/10-test-cases.csv`, TC-UI-CAT-011).
- `FR-PROD-001` records `/product/01MAF7PY7D2MRRG7W0KAZJ9MQT` (`docs/01-srs.md:168`; `docs/10-test-cases.csv`, TC-UI-PROD-001).
- Prior-session context records a separate earlier live route `/product/01MARS8MY5X5EZTW158JH5TB7Z`. The prior pilot/reconciliation note was not available as a checked-in file in this workspace, so it is historical context, not current evidence.

**Current live observations:**

- Activating the current Home Combination Pliers card navigated to `/product/01MAS04BQC4XSCRW5ZF7W2VGVC` and displayed the expected product heading and `$14.15`.
- Searching `Pliers` displayed four cards, including Combination Pliers with that same current route.
- Direct visits to the CSV route, the prior-session route, and the FR-PROD-001 route retained the requested URL but did not show a Combination Pliers heading or `$14.15` during the bounded wait; the only observed page heading was `Related products`.

**Disposition:** The conflict remains unresolved and requires a human decision. Do not silently change the SRS, test case, route, selection status, or Page Object. Current live evidence does not establish that the recorded routes should be replaced.

## Specification comparison and unverified items

- **FR-AUTH-029/030:** Specify successful login to `/account` and the authenticated user’s name in the top UI (`docs/01-srs.md:126-127`). Neither was verified. One credential-backed submit remained at `/auth/login`; the cause is unknown. No account name or credential value is included here.
- **TC-UI-AUTH-027 / FR-AUTH-031:** This synthetic-invalid-credential test was not run. No conclusion about its rejection copy is made.
- **Registration:** Initial controls and required attributes were inspected. No form submission occurred; validation messages documented in the feature inventory remain unverified live.
- **FR-CHECK-001/002:** Specify Cart `/checkout`, four step labels, and table headings (`docs/01-srs.md:194-195`). The guest page did not render those elements. The recorded inventory Cart is a populated registered-user snapshot, so the fresh guest observation is not a directly comparable state.
- **Product stock:** The Home card for Long Nose Pliers displayed `Out of stock`, consistent with the recorded snapshot. No stock-status text was visible on the inspected Combination Pliers detail page. Product-page stock behavior remains unverified.
- Category destination hrefs were inspected from the open Home menu; category destination pages themselves were not opened.
- No selection classifications were changed. Blocked/conditional cases remain as documented.

## Evidence and safety notes

Evidence consists of live browser URL/title observations, visible DOM text, input attributes/labels/placeholders, and Playwright role/label/placeholder locator counts. Existing specification references are listed above. No screenshots, credentials, tokens, cookies, or storage state were retained. The single login attempt was not retried; no logout action was taken. No registration, cart, product, quantity, checkout, or purchase mutation was performed. Any server-side effect of the one authorized login submit beyond the observed UI outcome is unknown.
