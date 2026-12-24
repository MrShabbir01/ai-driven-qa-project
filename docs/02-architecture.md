# Toolshop Architecture and QA Testability

## 1. Purpose and scope

This document records the architecture evidence available for the Toolshop application under test and the separate JavaScript/Playwright QA repository. It provides a traceable view of documented API contracts, observed UI areas, candidate boundaries, and testability questions. It does not assert undocumented runtime behavior.

Evidence labels: **Confirmed** means directly supported by checked-in project evidence; **Observed** means recorded from Toolshop UI in the feature inventory; **Documented** means stated in OpenAPI or official documentation without independent runtime confirmation; **Inference** is an explicitly reasoned interpretation; **[verify]** marks a question requiring further evidence.

The checked-in evidence comprises the approved SRS v1.1, OpenAPI document, feature inventory/screenshots, project instructions and AI logs. Official Practice Software Testing docs are supporting implementation evidence only and describe multiple sprint versions. The Toolshop architecture and this repository’s QA automation architecture are separate: Playwright is the test client, not a Toolshop component.

## 2. System context

```mermaid
flowchart LR
    Guest[Guest customer] --> Browser[Browser]
    Customer[Authenticated customer] --> Browser
    Browser --> UI[Toolshop frontend<br/>observed UI; implementation details limited]
    UI -. "relationship to API [verify]" .-> API[Toolshop REST API<br/>OpenAPI-documented]
    Consumer[API consumer] -->|documented API client interaction| API
    Admin[Administrator role<br/>API role descriptions documented] -->|API access; runtime [verify]| API
    QA[QA automation repository<br/>Playwright Test] -. "potential browser automation; no Toolshop test yet" .-> Browser
    QA -. "potential API test seam [verify]" .-> API
```

The feature inventory supports guest and authenticated customer UI states and a browser-based customer experience. The OpenAPI document describes a REST API and operation descriptions that identify an Administrator role for some operations; the SRS also lists an API consumer and Administrator. These actors are shown only at the documented API boundary. No Administrator-facing browser UI is evidenced. No checked-in evidence establishes that the frontend calls this particular API. The QA-to-browser edge denotes a potential automation capability: the existing starter tests target `playwright.dev`, not Toolshop, so no current Toolshop browser test is represented. No database, payment processor, OAuth provider, or hosting component is drawn as confirmed.

## 3. Component and responsibility overview

| Component or boundary | Responsibility | Evidence | Evidence status | QA relevance | Open questions |
|---|---|---|---|---|---|
| Browser frontend | Presents customer-facing pages for login, registration, catalogue, product, checkout, account, and contact | Feature inventory routes/screens; footer version | Observed | UI and cross-browser tests | Internal modules and current build version [verify] |
| REST API | Documents operations for products, carts, users, invoices and other resources | `docs/evidence/openapi.json` | Documented contract, runtime [verify] | Contract/API tests if approved endpoint is reachable | Conformance and UI relationship [verify] |
| Authentication | Login, logout, refresh, current-user, TOTP operations; bearer scheme | OpenAPI; Login UI inventory | Documented API and observed controls | Auth, authorization and session tests | Browser storage, lifecycle and active TOTP/Google flow [verify] |
| Product catalogue/details | UI categories, search controls, product page; product/category APIs | Feature inventory and OpenAPI | Observed UI and documented API | UI/API/contract seams | Result semantics and integration mapping [verify] |
| Cart/checkout | Cart UI and four recorded checkout steps; cart and invoice operations | Inventory; OpenAPI | Observed UI and documented API | Stateful integration/E2E seam | Successful purchase, persistence and UI/API relation [verify] |
| Payment-related functionality | UI payment selector/Check payment control; `/payment/check`, invoice contracts | Inventory; OpenAPI | Observed/documented | API and controlled end-to-end seam | Provider, processing, completion and order result [verify] |
| Customer account | My account UI; users, favorites and invoice API operations | Inventory; OpenAPI | Observed/documented | Authenticated UI/API seam | Actual destination pages and mapping [verify] |
| Contact | Contact form UI; `/messages` operations | Inventory; OpenAPI | Observed/documented | UI validation, API contract and integration | UI calls `POST /messages`? [verify] |
| QA automation framework | Playwright Test project with browser projects and starter test | `package.json`, config and test files | Confirmed repository implementation | Browser automation; potential API testing | Toolshop-specific fixtures/helpers not present [verify/planned] |

## 4. Technology stack and version evidence

| Technology/component | Reported technology/version | Source | Evidence status | Notes or uncertainty |
|---|---|---|---|---|
| Toolshop UI | `v2.5`; Angular `20.0.5` in footers | Feature inventory, multiple page entries | Observed | Captured footer evidence, not independent deployment/build verification; inventory dates/footers vary. |
| Toolshop frontend stack | Angular 20, Bootstrap 5 | Official documentation landing page, “Tech Stack” table | Documented by landing page | Landing-page statement is not tied to the observed `v2.5` UI or API 5.0.0; target correspondence [verify]. Bootstrap is not independently recorded in the inventory. |
| Toolshop backend | Laravel 12, PHP 8.3 | Official documentation landing page, “Tech Stack” table | Documented by landing page | Not confirmed as the exact running target backend; target-version applicability [verify]. |
| Database | MariaDB 10.6 | Official documentation landing page, “Tech Stack” table | Documented by landing page | No database evidence or schema checked in; target-version applicability [verify]. |
| Infrastructure | Docker, Nginx, PHP-FPM | Official documentation landing page, “Tech Stack” table | Documented by landing page | Does not establish the target’s deployed topology; applicability [verify]. |
| API description | OpenAPI `3.2.0`, API `5.0.0` | OpenAPI `openapi` and `info.version` | Confirmed in checked-in contract | Does not establish deployed API version/conformance. Servers list deployed API URL and `localhost:8091`. |
| QA language/runtime | JavaScript ES modules; Node.js 22.x and npm 9.x reported at setup | AGENTS.md, `package.json`, config | Confirmed project instructions/config; versions reported | `package.json` specifies package versions; current runtime was not probed in this read-only assessment. |
| QA test framework | `@playwright/test` `^1.66.1` | `package.json`; AGENTS.md reports installed 1.66.1 | Confirmed config/dependency; installed runtime not checked | Config projects: Chromium, Firefox, WebKit. |
| QA CI | GitHub Actions, Ubuntu, `actions/setup-node` with `lts/*`, `npm ci`, Playwright install and test | `.github/workflows/playwright.yml` | Confirmed repository configuration | CI selects moving Node LTS, not a pinned Node 22 runtime. Workflow behavior was not executed. |

Official docs reference: [Practice Software Testing documentation](https://testsmith-io.github.io/practice-software-testing/#/), landing-page “Tech Stack” table. The site is JavaScript-rendered; detailed section-level architecture, authentication, deployment, payment, and persistence content was not available for independent inspection in this assessment. The stack rows above therefore report landing-page content only. Whether that content applies to the observed UI `v2.5` and documented API `5.0.0` remains [verify].

## 5. Complete API endpoint inventory

The checked-in spec has **81 operations**, independently counted by iterating all entries under `paths` and counting each standard HTTP operation key (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`, `TRACE`) once. There is no root-level `security` declaration. For an operation with an explicit `security`, that declaration is effective; where the operation also omits `security`, no requirement is declared by either level. If an operation declared `security: []`, it would explicitly override inheritance, but none do. This is a contract statement, not runtime authorization evidence. A security array expresses alternatives (OR); schemes within one object are conjunctive (AND).

Request details below distinguish request-body requiredness from schema properties marked required. Response codes are copied from each operation’s `responses` keys. For security, `No security requirement declared` means neither root nor operation declaration exists; it does not prove runtime public accessibility. A documented `401` response is separate from an OpenAPI `security` declaration and does not establish that the operation requires bearer authentication. The following operations list `401` while declaring no security requirement: `deleteCart` (`DELETE /carts/{cartId}`), `deleteProductFromCart` (`DELETE /carts/{cartId}/product/{productId}`), `storeUser` (`POST /users/register`), `login-customer` (`POST /users/login`), and `forgotPassword` (`POST /users/forgot-password`). Their runtime authorization behavior remains [verify]; the API owner should clarify the intended contract.

| HTTP method | Endpoint path | Operation ID | Summary or purpose | Effective security requirement | Request body or important parameters | Documented response codes | Related SRS API requirement ID | Notes |
|---|---|---|---|---|---|---|---|---|
| GET | /brands | getBrands | Retrieve all brands | No security requirement declared (operation and root absent) | — | 200, 404, 405 | Not directly mapped |  |
| POST | /brands | storeBrand | Store new brand | No security requirement declared (operation and root absent) | request body required: application/json schema BrandRequest; no schema properties marked required; other properties: name, slug | 201, 404, 405, 409, 422 | Not directly mapped |  |
| GET | /brands/{brandId} | getBrand | Retrieve specific brand | No security requirement declared (operation and root absent) | path `brandId` required (string) | 200, 404, 405 | Not directly mapped |  |
| PUT | /brands/{brandId} | updateBrand | Update specific brand | No security requirement declared (operation and root absent) | path `brandId` required (string); request body required: application/json schema BrandRequest; no schema properties marked required; other properties: name, slug | 200, 404, 405, 409, 422 | Not directly mapped |  |
| DELETE | /brands/{brandId} | deleteBrand | Delete specific brand | apiAuth | path `brandId` required (string) | 204, 401, 403, 404, 409, 405, 422 | Not directly mapped |  |
| PATCH | /brands/{brandId} | patchBrand | Partially update specific brand | No security requirement declared (operation and root absent) | path `brandId` required (string); request body required: application/json schema BrandRequest; no schema properties marked required; other properties: name, slug | 200, 404, 405, 409, 422 | Not directly mapped |  |
| GET | /brands/search | searchBrand | Retrieve specific brands matching the search query | No security requirement declared (operation and root absent) | query `q` required (string) | 200, 404, 405 | Not directly mapped |  |
| POST | /carts | createCart | Create a new cart | No security requirement declared (operation and root absent) | — | 201, 404, 405, 422 | API-008 |  |
| POST | /carts/{id} | addItem | Add item to cart | No security requirement declared (operation and root absent) | path `id` required (string); request body required: application/json schema inline; required properties: product_id, quantity | 200, 404, 405, 422 | API-009 |  |
| GET | /carts/{cartId} | getCart | Retrieve specific cart | No security requirement declared (operation and root absent) | path `cartId` required (string) | 200, 404, 405 | API-010 | SRS notes incomplete cart response schema (OQ-API-02). |
| DELETE | /carts/{cartId} | deleteCart | Delete Cart | No security requirement declared (operation and root absent) | path `cartId` required (string) | 204, 401, 404, 409, 405, 422 | Not directly mapped |  |
| PUT | /carts/{cartId}/product/quantity | updateCartQuantity | Update quantity of item in cart | No security requirement declared (operation and root absent) | path `cartId` required (string); request body required: application/json schema inline; required properties: product_id, quantity | 200, 404, 405, 422 | API-011 |  |
| DELETE | /carts/{cartId}/product/{productId} | deleteProductFromCart | Delete product from cart | No security requirement declared (operation and root absent) | path `cartId` required (string); path `productId` required (string) | 204, 401, 404, 409, 405, 422 | API-012 |  |
| GET | /categories/tree | getCategoriesTree | Retrieve all categories (including subcategories) | No security requirement declared (operation and root absent) | query `by_category_slug` optional (string) | 200, 404, 405 | Not directly mapped |  |
| GET | /categories | getCategories | Retrieve all categories | No security requirement declared (operation and root absent) | — | 200, 404, 405 | Not directly mapped |  |
| POST | /categories | storeCategory | Store new category | No security requirement declared (operation and root absent) | request body required: application/json schema CategoryRequest; no schema properties marked required; other properties: name, slug, parent_id | 201, 404, 405, 409, 422 | Not directly mapped |  |
| GET | /categories/tree/{categoryId} | getCategory | Retrieve specific category (including subcategories) | No security requirement declared (operation and root absent) | path `categoryId` required (string) | 200, 404, 405 | Not directly mapped |  |
| GET | /categories/search | searchCategory | Retrieve specific categories matching the search query | No security requirement declared (operation and root absent) | query `q` required (string) | 200, 404, 405 | Not directly mapped |  |
| PUT | /categories/{categoryId} | updateCategory | Update specific category | No security requirement declared (operation and root absent) | path `categoryId` required (string); request body required: application/json schema CategoryRequest; no schema properties marked required; other properties: name, slug, parent_id | 200, 404, 405, 409, 422 | Not directly mapped |  |
| DELETE | /categories/{categoryId} | deleteCategory | Delete specific category | apiAuth | path `categoryId` required (string) | 204, 401, 404, 409, 405, 422 | Not directly mapped |  |
| PATCH | /categories/{categoryId} | patchCategory | Partially update specific category | No security requirement declared (operation and root absent) | path `categoryId` required (string); request body required: application/json schema CategoryRequest; no schema properties marked required; other properties: name, slug, parent_id | 200, 404, 405, 409, 422 | Not directly mapped |  |
| GET | /messages | getMessages | Retrieve messages | apiAuth | query `page` optional (integer) | 200, 401, 404, 405 | Not directly mapped |  |
| POST | /messages | sendMessage | Send new contact message | No security requirement declared (operation and root absent) | request body required: application/json schema ContactRequest; required properties: subject, message; other properties: name, email | 200, 404, 405 | API-017 | API-017; UI/API relationship is not established. |
| POST | /messages/{messageId}/attach-file | attachFile | Attach file to contact message | No security requirement declared (operation and root absent) | path `messageId` required (string); request body not marked required: multipart/form-data schema inline; no schema properties marked required; other properties: file | 200, 404, 405 | Not directly mapped |  |
| GET | /messages/{messageId} | getMessage | Retrieve specific message | apiAuth | path `messageId` required (string) | 200, 401, 404, 405 | Not directly mapped |  |
| POST | /messages/{messageId}/reply | replyToMessage | Send new contact message | apiAuth | path `messageId` required (string); request body required: application/json schema ContactRequest; required properties: subject, message; other properties: name, email | 200, 401, 404, 405 | Not directly mapped |  |
| PUT | /messages/{messageId}/status | updateMessageStatus | Set a new message status | apiAuth | path `messageId` required (string); request body not marked required: application/json schema inline; no schema properties marked required; other properties: status | 200, 401, 404, 405 | Not directly mapped |  |
| GET | /favorites | getFavorites | Retrieve all favorites | apiAuth | — | 200, 401, 404, 405 | Not directly mapped |  |
| POST | /favorites | storeFavorite | Store new favorite | apiAuth | request body required: application/json schema FavoriteRequest; no schema properties marked required; other properties: product_id | 200, 401, 404, 405, 409, 422 | API-013 |  |
| GET | /favorites/{favoriteId} | getFavorite | Retrieve specific favorite | apiAuth | path `favoriteId` required (string) | 200, 401, 404, 405 | Not directly mapped |  |
| DELETE | /favorites/{favoriteId} | deleteFavorite | Delete specific favorite | apiAuth | path `favoriteId` required (string) | 204, 401, 404, 409, 405, 422 | Not directly mapped |  |
| GET | /images | getImages | Retrieve all images | No security requirement declared (operation and root absent) | — | 200, 404, 405 | Not directly mapped |  |
| GET | /invoices | getInvoices | Retrieve all invoices | apiAuth | query `page` optional (integer) | 200, 401, 404, 405 | API-014 |  |
| POST | /invoices | storeInvoice | Store new invoice | apiAuth | request body required: application/json schema InvoiceRequest; required properties: billing_street, billing_city, billing_state, billing_country, billing_postal_code, payment_method, payment_details, cart_id | 200, 401, 404, 405, 422 | Not directly mapped |  |
| POST | /invoices/guest | storeGuestInvoice | Store new guest invoice | No security requirement declared (operation and root absent) | request body required: application/json schema InvoiceRequest; required properties: billing_street, billing_city, billing_state, billing_country, billing_postal_code, payment_method, payment_details, cart_id; other properties: guest_email, guest_first_name, guest_last_name | 200, 422 | API-015 | Guest invoice contract; does not prove checkout completion. |
| GET | /invoices/{invoiceId} | getInvoice | Retrieve specific invoice | apiAuth | path `invoiceId` required (string) | 200, 401, 404, 405 | Not directly mapped |  |
| PUT | /invoices/{invoiceId} | updateInvoice | Update specific invoice | apiAuth | path `invoiceId` required (string); request body required: application/json schema InvoiceRequest; required properties: billing_street, billing_city, billing_state, billing_country, billing_postal_code, payment_method, payment_details, cart_id | 200, 401, 404, 405, 422 | Not directly mapped |  |
| PATCH | /invoices/{invoiceId} | patchInvoice | Partially update specific invoice | apiAuth | path `invoiceId` required (string); request body required: application/json schema InvoiceRequest; required properties: billing_street, billing_city, billing_state, billing_country, billing_postal_code, payment_method, payment_details, cart_id | 200, 401, 404, 405, 422 | Not directly mapped |  |
| GET | /invoices/{invoice_number}/download-pdf | downloadPDF | Download already generated PDF of a specific invoice | apiAuth | path `invoice_number` required (string) | 200, 401, 404, 405 | Not directly mapped |  |
| GET | /invoices/{invoice_number}/download-pdf-status | downloadPDFStatus | Retrieve the status of the PDF. | apiAuth | path `invoice_number` required (string) | 200, 401, 404, 405 | Not directly mapped |  |
| PUT | /invoices/{invoiceId}/status | updateInvoiceStatus | Update invoice status | apiAuth | path `invoiceId` required (string); request body not marked required: application/json schema inline; no schema properties marked required; other properties: status, status_message | 200, 401, 404, 405, 422 | Not directly mapped |  |
| GET | /invoices/search | searchInvoice | Retrieve specific invoices matching the search query | apiAuth | query `q` required (string); query `page` optional (integer) | 200, 401, 404, 405 | Not directly mapped |  |
| POST | /payment/check | checkPayment | Check payment | No security requirement declared (operation and root absent) | request body required: application/json schema PaymentRequest; no schema properties marked required; other properties: payment_method, payment_details | 200 | Not directly mapped | Payment-related operation; provider/runtime behavior unverified. |
| GET | /postcode-lookup | postcodeLookup | Lookup address details by postcode | No security requirement declared (operation and root absent) | query `country` required (string); query `postcode` required (string); query `house_number` optional (string) | 200, 422, 502 | Not directly mapped | 502 response is documented as upstream lookup failure; provider unidentified. |
| GET | /products | getProducts | Retrieve all products | No security requirement declared (operation and root absent) | query `by_brand` optional (string); query `by_category` optional (string); query `is_rental` optional (string); query `between` optional (string); query `sort` optional (string); query `page` optional (integer) | 200, 404, 405 | API-004 |  |
| POST | /products | storeProduct | Store new product | No security requirement declared (operation and root absent) | request body required: application/json schema ProductRequest; no schema properties marked required; other properties: name, description, price, category_id, brand_id, product_image_id, is_location_offer, is_rental, co2_rating | 200, 404, 405, 422 | Not directly mapped |  |
| GET | /products/{productId} | getProduct | Retrieve specific product | No security requirement declared (operation and root absent) | path `productId` required (string) | 200, 404, 405 | API-006 |  |
| PUT | /products/{productId} | updateProduct | Update specific product | No security requirement declared (operation and root absent) | path `productId` required (string); request body required: application/json schema ProductRequest; no schema properties marked required; other properties: name, description, price, category_id, brand_id, product_image_id, is_location_offer, is_rental, co2_rating | 200, 404, 405, 422 | Not directly mapped |  |
| DELETE | /products/{productId} | deleteProduct | Delete specific product | apiAuth | path `productId` required (string) | 204, 401, 404, 409, 405, 422 | Not directly mapped |  |
| PATCH | /products/{productId} | patchProduct | Partially update specific product | No security requirement declared (operation and root absent) | path `productId` required (string); request body required: application/json schema ProductRequest; no schema properties marked required; other properties: name, description, price, category_id, brand_id, product_image_id, is_location_offer, is_rental, co2_rating | 200, 404, 405, 422 | Not directly mapped |  |
| GET | /products/{productId}/related | getRelatedProducts | Retrieve related products | No security requirement declared (operation and root absent) | path `productId` required (string) | 200, 404, 405 | Not directly mapped |  |
| GET | /products/search | searchProduct | Retrieve specific products matching the search query | No security requirement declared (operation and root absent) | query `q` required (string); query `page` optional (integer) | 200, 404, 405 | API-005 |  |
| GET | /products/{productId}/specs | getProductSpecs | Retrieve specs for a product | No security requirement declared (operation and root absent) | path `productId` required (string) | 200 | API-007 |  |
| POST | /products/{productId}/specs | storeProductSpec | Add a spec to a product | apiAuth | path `productId` required (string); request body required: application/json schema inline; required properties: spec_name, spec_value; other properties: spec_unit | 201, 401, 422 | Not directly mapped |  |
| GET | /products/{productId}/specs/{specId} | getProductSpec | Retrieve a specific spec | No security requirement declared (operation and root absent) | path `productId` required (string); path `specId` required (string) | 200 | Not directly mapped |  |
| PUT | /products/{productId}/specs/{specId} | updateProductSpec | Update a spec | apiAuth | path `productId` required (string); path `specId` required (string); request body required: application/json schema inline; no schema properties marked required; other properties: spec_name, spec_value, spec_unit | 200, 401 | Not directly mapped |  |
| DELETE | /products/{productId}/specs/{specId} | deleteProductSpec | Delete a spec | apiAuth | path `productId` required (string); path `specId` required (string) | 204, 401 | Not directly mapped |  |
| GET | /product-specs/names | getSpecNames | Retrieve all distinct spec names with their values | No security requirement declared (operation and root absent) | — | 200 | Not directly mapped |  |
| GET | /reports/total-sales-per-country | getTotalSalesPerCountry | Get total sales per country | apiAuth | — | 200, 401, 404 | Not directly mapped | No direct API requirement; outside selected SRS API subset. |
| GET | /reports/top10-purchased-products | getTopPurchasedProducts | Get top 10 purchased products | apiAuth | — | 200, 401, 404 | Not directly mapped | No direct API requirement; outside selected SRS API subset. |
| GET | /reports/top10-best-selling-categories | getBestSellingCategories | Get top 10 best selling categories | apiAuth | — | 200, 401, 404 | Not directly mapped | No direct API requirement; outside selected SRS API subset. |
| GET | /reports/total-sales-of-years | getTotalSalesOfYears | Get total sales of years | apiAuth | query `years` optional (integer) | 200, 401, 404 | Not directly mapped | No direct API requirement; outside selected SRS API subset. |
| GET | /reports/average-sales-per-month | getAverageSalesPerMonth | Get average sales per month | apiAuth | query `year` optional (integer) | 200, 401, 404 | Not directly mapped | No direct API requirement; outside selected SRS API subset. |
| GET | /reports/average-sales-per-week | getAverageSalesPerWeek | Get average sales per week | apiAuth | query `year` optional (integer) | 200, 401, 404 | Not directly mapped | No direct API requirement; outside selected SRS API subset. |
| GET | /reports/customers-by-country | getCustomersByCountry | Get customers by country | apiAuth | — | 200, 401, 404 | Not directly mapped | No direct API requirement; outside selected SRS API subset. |
| GET | /sales-stream | salesStream | Live sales feed over Server-Sent Events (SSE) | No security requirement declared (operation and root absent) | query `limit` optional (integer); query `interval` optional (integer); query `seed` optional (integer) | 200 | Not directly mapped | Summary documents Server-Sent Events. |
| POST | /totp/setup | setupTotp | Setup TOTP for the authenticated user | apiAuth | — | 200, 400 | Not directly mapped | No direct API requirement; outside selected SRS API subset. |
| POST | /totp/verify | verifyTotp | Verify TOTP code for the authenticated user | apiAuth | request body required: application/json schema inline; no schema properties marked required; other properties: access_token, totp | 200, 400 | Not directly mapped | No direct API requirement; outside selected SRS API subset. |
| GET | /users | getUsers | Retrieve all users | apiAuth | query `page` optional (integer) | 200, 400, 401 | Not directly mapped | No direct API requirement; outside selected SRS API subset. |
| POST | /users/register | storeUser | Store new user | No security requirement declared (operation and root absent) | request body required: application/json schema UserRequest; required properties: first_name, last_name, email, password; other properties: address, phone, dob | 201, 400, 401, 409, 422, 403 | API-002 |  |
| POST | /users/login | login-customer | Login customer | No security requirement declared (operation and root absent) | request body not marked required: application/json schema inline; required properties: email, password | 200, 400, 401, 403, 423 | API-001 |  |
| POST | /users/forgot-password | forgotPassword | Request a new password | No security requirement declared (operation and root absent) | request body not marked required: application/json schema inline; no schema properties marked required; other properties: email | 200, 401, 400, 403 | Not directly mapped |  |
| POST | /users/change-password | changePassword | Change password | apiAuth | request body not marked required: application/json schema inline; no schema properties marked required; other properties: current_password, new_password, new_password_confirmation | 200, 401 | Not directly mapped |  |
| GET | /users/me | get-current-customer-info | Retrieve current customer info | apiAuth | — | 200, 401 | API-003 |  |
| GET | /users/logout | logOut | Logout - invalidate the token | apiAuth | — | 200, 400, 401 | API-016 |  |
| GET | /users/refresh | refreshToken | Retrieve a refreshed token | apiAuth | — | 200, 400, 401 | Not directly mapped |  |
| GET | /users/{userId} | getUser | Retrieve specific user | apiAuth | path `userId` required (string) | 200, 401, 404, 405 | Not directly mapped |  |
| PUT | /users/{userId} | updateUser | Update specific user | apiAuth | path `userId` required (string); request body required: application/json schema UserRequest; required properties: first_name, last_name, email, password; other properties: address, phone, dob | 200, 401, 405, 409, 422, 403 | Not directly mapped |  |
| DELETE | /users/{userId} | deleteUser | Delete specific user | apiAuth | path `userId` required (string) | 204, 401, 404, 409, 405, 403 | Not directly mapped |  |
| PATCH | /users/{userId} | patchUser | Partially update specific user | apiAuth | path `userId` required (string); request body required: application/json schema UserRequest; required properties: first_name, last_name, email, password; other properties: address, phone, dob | 200, 401, 405, 409, 422, 403 | Not directly mapped |  |
| GET | /users/search | searchUser | Retrieve specific users matching the search query | apiAuth | query `q` required (string); query `page` optional (integer) | 200, 401, 404 | Not directly mapped | No direct API requirement; outside selected SRS API subset. |

## 6. SRS-to-API traceability

SRS v1.1 defines **17 API requirements**, API-001 through API-017, for a selected customer-facing subset. The complete contract has 81 operations; **17 operations map directly** by exact method/path to these requirement IDs and **64 operations are not directly mapped**. “Not directly mapped” does not mean unimportant or out of scope in the API contract; it means there is no direct API requirement ID in the SRS.

| SRS API requirement | Operation | Related existing FR IDs stated in SRS | Traceability note |
|---|---|---|---|
| API-001 | `POST /users/login` | FR-AUTH-029, FR-AUTH-031 | Login success and invalid-credential UI outcomes. |
| API-002 | `POST /users/register` | FR-AUTH-008 | Indirect: FR-AUTH-008 specifies registration page presence/heading, not successful registration submission. |
| API-003 | `GET /users/me` | FR-AUTH-030, FR-ACCOUNT-001 | Current customer information relates to displayed account identity/page. |
| API-004 | `GET /products` | FR-CAT-004, FR-CAT-007, FR-CAT-010 | Sort/filter controls and recorded catalogue snapshot; no UI/API call is asserted. |
| API-005 | `GET /products/search` | FR-CAT-001 | Search control relationship only; result semantics remain unresolved. |
| API-006 | `GET /products/{productId}` | FR-PROD-001, FR-PROD-004, FR-PROD-006, FR-PROD-007 | Product detail properties/observations. |
| API-007 | `GET /products/{productId}/specs` | FR-PROD-009 | Product specification display. |
| API-008 | `POST /carts` | No direct FR relationship stated | API contract requirement has no `Related to` FR clause. |
| API-009 | `POST /carts/{id}` | FR-PROD-014, FR-CHECK-003 | Add-to-cart control and recorded cart state; actual UI call is unverified. |
| API-010 | `GET /carts/{cartId}` | No direct FR relationship stated | API contract requirement has no `Related to` FR clause. |
| API-011 | `PUT /carts/{cartId}/product/quantity` | FR-CHECK-005 | Cart quantity control; behavior is partly unresolved. |
| API-012 | `DELETE /carts/{cartId}/product/{productId}` | FR-CHECK-006 | Cart remove control; resulting behavior is unresolved. |
| API-013 | `POST /favorites` | FR-PROD-015, FR-ACCOUNT-004 | Favorite control/link; actual UI/API relationship is unverified. |
| API-014 | `GET /invoices` | FR-ACCOUNT-006 | Invoices navigation link only; destination contents remain unresolved. |
| API-015 | `POST /invoices/guest` | FR-CHECK-015, FR-CHECK-024, FR-CHECK-033 | Guest, billing, and payment UI fields/options; not evidence of purchase completion or UI/API integration. |
| API-016 | `GET /users/logout` | No direct FR relationship stated | API contract requirement has no `Related to` FR clause. |
| API-017 | `POST /messages` | No direct FR relationship stated | Contact UI/API relationship is explicitly unresolved by OQ-API-01. |

These are the FR relationships explicitly stated by the SRS API requirement rows; no new links are inferred. The SRS’s six UI areas are Authentication, Product Catalogue, Product Details, Cart and Checkout, Customer Account, and Contact. API operations also cover brands, categories, images, admin-style mutations, message management, reporting, SSE, TOTP, postcode lookup, and user administration; 64 operations have no direct API requirement ID. Related FRs indicate requirement subject matter, not proof that the UI calls an endpoint. The SRS open questions continue to govern unresolved outcomes, including checkout/payment completion, cart response completeness, and the Contact UI/API relationship.

The SRS retains `[verify]` questions for password policy, successful registration, Google sign-in, catalogue outcomes, cart effects, checkout progression, purchase/payment outcome, account destinations, Contact submission, API error-body completeness, cart response completeness, NFRs, and system boundaries. See SRS Section 6 for the full source wording. No requirement text or ID is changed here.

## 7. Authentication and authorization architecture

### Documented contract and observed controls

- `POST /users/login` accepts a JSON body with required `email` and `password`; its `200` response is described as a token and documents `access_token`, `token_type`, and `expires_in`. The operation also lists `400`, `401`, `403`, and `423` responses with descriptions for some conditions.
- `components.securitySchemes.apiAuth` is HTTP bearer with `bearerFormat: JWT`. Operations explicitly declaring `apiAuth` use that contract security requirement. The root has no security declaration, so operations with no local declaration do not inherit bearer from the root.
- `GET /users/logout` declares `apiAuth`; summary says token invalidation and responses include `200`, `400`, `401`. The spec does not establish actual invalidation timing/effect at runtime.
- `GET /users/refresh` declares `apiAuth` and documents a refreshed token response (`200`) plus `400` and `401`. Triggering policy and client lifecycle are not described.
- `POST /totp/setup` and `POST /totp/verify` declare `apiAuth`; the latter documents body properties `access_token` and `totp`. Their place in customer login and runtime activation are [verify].
- The feature inventory observes Login and registration pages and a `Sign in with Google` button. It does not show the Google flow. No OAuth/Google endpoint appears in this OpenAPI inventory.

### Documented authentication operations (no client order implied)

```mermaid
flowchart LR
    Client[API client<br/>browser storage/lifecycle unknown]
    Login[POST /users/login<br/>email and password]
    Token[200 token response<br/>access_token, token_type, expires_in]
    Protected[Operation declaring apiAuth<br/>bearer security]
    Refresh[GET /users/refresh<br/>independent documented operation]
    Logout[GET /users/logout<br/>independent documented operation]
    Client -->|login request| Login
    Login -->|documented response| Token
    Client -.->|bearer request, where required| Protected
    Client -.->|documented operation; timing [verify]| Refresh
    Client -.->|documented operation; timing [verify]| Logout
```

This diagram presents documented API operations, not an observed browser session or prescribed lifecycle. The OpenAPI does not state when refresh or logout occurs relative to login or one another. Browser storage (cookies, localStorage, sessionStorage, or another mechanism), token attachment in frontend requests, expiry handling, refresh timing, logout effects, and Google OAuth implementation are [verify].
## 8. Application integration boundaries

| Boundary | Documented evidence | Observed evidence | Unverified relationship/details |
|---|---|---|---|
| Frontend ↔ REST API | OpenAPI lists API server and customer operations | UI pages and states in feature inventory | Whether the frontend calls this API, which operations, deployment/version pairing [verify] |
| Authentication | Login/register/forgot-password/change-password, refresh/logout and bearer scheme documented | Login/register/forgot UI and Google sign-in button observed | Browser token storage, OAuth, complete session lifecycle and runtime authorization [verify] |
| Catalogue/product | Product, category, search, related and spec operations documented | Home/category/product pages and controls observed | UI-to-endpoint calls and search/filter/sort outcomes [verify] |
| Cart/checkout | Cart mutation/retrieval and invoice operations documented | Cart and four checkout screens recorded | Cart response completeness, UI/API mapping, success journey and state persistence [verify] |
| Payment | `/payment/check`, invoice request payment fields documented | Payment selector and `Check payment` control observed | Provider identity, real processing, payment completion, side effects and external boundary [verify] |
| Account/invoices | User, favorites and invoice operations documented | My account page and links recorded | Destinations, page contents, UI/API mapping, invoice/order behavior [verify] |
| Contact/messages | `POST /messages` documented; other message operations documented | Contact form and validation observed | Whether valid UI submit calls `POST /messages`; server result/runtime [verify] |
| Postcode lookup | `/postcode-lookup` has country/postcode/optional house number and documented `502` upstream lookup failure | Registration/billing helper text indicates address-related fields; no runtime call evidence | Upstream provider, whether UI uses endpoint, availability and failure handling [verify] |
| External identity/payment | No provider identity established in checked-in API/UI evidence | Google button and payment options observed | Whether external services exist in target, provider/mode and test support [verify] |

## 9. QA automation architecture

This is the architecture of the **QA repository**, separate from Toolshop. Confirmed structure includes `tests/example.spec.js`, `playwright.config.js`, `package.json`, `package-lock.json`, docs/evidence, and `.github/workflows/playwright.yml`. `package.json` declares `@playwright/test` `^1.66.1`; `AGENTS.md` reports Node.js 22.x, npm 9.x and installed Playwright Test 1.66.1. Config declares Chromium, Firefox, and WebKit projects, HTML reporter, trace on first retry, `testDir: ./tests`, and a commented baseURL and dotenv loader. The starter test targets `playwright.dev`, not Toolshop; the repository currently has no Toolshop-targeted browser test. Browser projects make automation possible but do not establish existing Toolshop coverage.

The GitHub Actions workflow uses Ubuntu, Node `lts/*`, `npm ci`, Playwright browser installation, and `npx playwright test`; it uploads the HTML report. The workflow was inspected but not run. No Toolshop-specific test suites, Page Objects, fixtures, API clients, auth helpers, data factories, or application setup are present in the inspected project tree. `src/`, `tests/ui/`, and `tests/api/` do not currently exist. These are potential future architecture elements, not current implementation.

## 10. QA test seams

| Test seam | Relevant component/boundary | Suitable testing level | Evidence available | Testability limitation | Potential QA use |
|---|---|---|---|---|---|
| UI validation and navigation | Browser frontend | UI | Feature inventory includes routes, controls and recorded validation states | Many success/outcome states unresolved; feature inventory is not current runtime check | Verify evidence-backed visible states and navigation in normal app |
| REST contract | API | API/contract | Complete OpenAPI paths, schemas, security declarations and response codes | Runtime availability/conformance not established | Validate documented contract against an approved target |
| Auth/authorization | Login, bearer API | API, UI, integration | Login token schema and protected operation declarations/401s | Approved credentials, role data and runtime behavior needed | Exercise documented auth boundaries if authorized test environment exists |
| Browser session | Frontend ↔ auth | UI/integration | Logged-in and guest UI states recorded | Token/cookie/storage strategy unknown | Observe session creation, persistence and logout without assuming storage |
| Catalogue/product | UI and product APIs | UI, API, integration | Product/search/detail/spec operations and page inventory | Search/filter outcomes and UI-to-API calls unknown | Check controlled catalog state and contract separately |
| Cart/checkout | Cart and invoice APIs plus checkout UI | API, integration, E2E | Cart operations and four observed checkout steps | Cart response partial; stateful setup/cleanup and purchase result unknown | Isolated cart flow after approved data and expected outcomes are verified |
| Payment | Payment check/invoice | API, integration, E2E | `/payment/check`, invoice schemas, UI payment options | Provider and successful payment semantics unknown | Contract-level tests first; end-to-end only with approved safe test mode [verify] |
| Account/invoices | User/favorite/invoice operations and account UI | UI, API, integration | Current user/favorites/invoices contracts and account page | Account destination behaviors and ownership setup unknown | Authenticated contract checks with project-owned account/data |
| Contact | Contact UI and `/messages` | UI, API, integration | Form inventory and API-017 contract | UI/API relation and successful submission not confirmed | UI validation and isolated contract test; correlate runtime request only with evidence |
| Data setup/cleanup | Stateful API operations | API/integration | Create/update/delete operations documented | Permission, shared data risks and cleanup process unknown | Establish owned data and reversible cleanup before mutation testing |
| External dependencies | Postcode, possible identity/payment | Integration | Postcode endpoint includes 502; Google/payment UI controls observed | Providers and test doubles/modes not identified | Characterize dependency boundary and failure behavior once confirmed |
| Browser coverage | Browser frontend | UI/E2E | Chromium, Firefox, WebKit projects configured | Supported versions and complete cross-browser behavior [verify] | Bounded smoke tests after support matrix confirmation |

## 11. Architecture and testability risks

These are investigation risks, not confirmed Toolshop defects.

| Risk ID | Description | Supporting evidence | Impact on QA | Evidence status | Recommended investigation or mitigation |
|---|---|---|---|---|---|
| A4-RISK-01 | The documented API has 81 operations; SRS selects 17 API requirements. | OpenAPI recount and SRS Section 1.2/4 | Coverage and architecture scope may be confused | Confirmed | Keep all operations inventoried and label 64 `Not directly mapped`; get scope decisions before adding requirements. |
| A4-RISK-02 | Some documented error responses have no response content schema; this does not apply to every error response. | OpenAPI `UnprocessableEntityResponse` contains a description but no `content` and is referenced by `storeBrand` (`POST /brands`, 422), `addItem` (`POST /carts/{id}`, 422), and `storeGuestInvoice` (`POST /invoices/guest`, 422); SRS OQ-API-03. | Error-body assertions for these cases cannot be specified from the contract. | Confirmed for the cited response component/operations | Assert documented status codes only for these responses until schema/message contracts are supplied; inspect each other error response individually. |
| A4-RISK-03 | Cart retrieval documents limited response fields; purchase completion is unresolved. | API-010, OQ-API-02, OQ-CHECK-06/10 | Cart totals and end-to-end purchase expectations cannot be safely asserted | Confirmed evidence gap | Confirm response schema and verify normal-app purchase path with approved test data. |
| A4-RISK-04 | Frontend/API relationships are not established. | SRS OQ-API-01; no network evidence in inventory | API tests may not represent UI integration | Confirmed evidence gap | Capture approved normal-app request evidence and map only observed calls. |
| A4-RISK-05 | Official documentation covers multiple sprint versions; exact stack correspondence is unknown. | Official docs describe incremental versions; inventory footer says UI v2.5/Angular 20.0.5; API spec v5.0.0 | Could misstate architecture/version pairing | Confirmed | Confirm matching release/source docs before asserting runtime components. |
| A4-RISK-06 | Test accounts, isolated data and cleanup policy are not established in checked-in evidence. | SRS Section 2.5 and OQ-SCOPE-01 | Stateful tests may be non-repeatable or alter shared data | Confirmed evidence gap | Obtain project-owned account/data and approved cleanup procedure before mutation tests. |
| A4-RISK-07 | Google sign-in and payment-provider boundaries are unknown. | UI controls observed; no provider implementation evidence | External redirects, credentials and nondeterministic dependencies may block tests | Confirmed evidence gap | Verify provider/test mode and boundary; avoid inferring from controls alone. |
| A4-RISK-08 | Authentication browser storage and refresh lifecycle are unspecified. | OpenAPI provides token operations; inventory records UI states only | Session tests can assert the wrong persistence behavior | Confirmed evidence gap | Observe normal application with approved account and document storage/request lifecycle without assuming it. |
| A4-RISK-09 | OpenAPI has no root security; operation security varies. | Checked-in document root has no `security`; some operations have explicit `apiAuth` | Incorrectly applying bearer expectations can invalidate authorization tests | Confirmed contract fact | Derive effective security per operation, as this table does, then verify runtime separately. |
| A4-RISK-10 | Browser project names are configured but supported versions are not established. | Playwright config and SRS NFR-005/OQ-NFR-04 | Compatibility failures may be hard to classify | Confirmed evidence gap | Agree browser/version support and pin/report actual execution versions. |

## 12. Open questions and verification items

| ID | Question | Related SRS OQ | Evidence needed |
| ARCH-VERIFY-001 | Which official documentation sprint/version corresponds to the observed UI `v2.5` and OpenAPI `5.0.0`? | No direct SRS OQ | Version mapping from official source/release artifacts or owner confirmation. |
| ARCH-VERIFY-002 | What implementation stack and deployment topology are active for the target environment? | OQ-SCOPE-01 | Target-specific official architecture pages or owner-approved implementation evidence; do not infer from multi-version landing page. |
| ARCH-VERIFY-003 | Does the Toolshop frontend call the API server in the checked-in OpenAPI, and which operations? | OQ-API-01 (Contact-specific relationship); broader API/UI mapping has no single existing OQ | Normal-app browser network evidence from approved test session, correlated by operation/path. |
| ARCH-VERIFY-004 | How are browser tokens stored, attached, refreshed, expired, and invalidated? | OQ-NFR-07; OQ-SCOPE-01 | Runtime request/storage observation with an approved account and documented API behavior. |
| ARCH-VERIFY-005 | Is Google sign-in implemented, and what identity/provider boundary does it use? | OQ-AUTH-05 | Normal-app activation evidence and authoritative provider/config documentation. |
| ARCH-VERIFY-006 | What payment methods, provider(s), test mode, and completion semantics are supported? | OQ-CHECK-06, OQ-CHECK-09, OQ-CHECK-10; OQ-SCOPE-01 | Full UI labels and approved test-flow evidence plus authoritative payment documentation. |
| ARCH-VERIFY-007 | What is the complete cart response schema and how does it correspond to checkout UI state? | OQ-API-02 | API owner contract and/or approved captured response plus UI correlation. |
| ARCH-VERIFY-008 | Does Contact submission use `POST /messages`; what is the valid success outcome? | OQ-API-01; OQ-CONTACT-02 | Normal-app network observation and approved valid submission result. |
| ARCH-VERIFY-009 | What upstream service does postcode lookup use, and does the UI invoke it? | OQ-CHECK-08; OQ-SCOPE-01 | Target-specific documentation and normal-app request/failure observation. |
| ARCH-VERIFY-010 | What approved project-owned accounts, data setup, and cleanup boundaries are available? | OQ-SCOPE-01 | Owner-approved test account/data policy and safe cleanup procedure. |
| ARCH-VERIFY-011 | What browser versions and supported customer journeys define the compatibility baseline? | OQ-NFR-04 | Owner-approved browser matrix and bounded smoke scope. |
| ARCH-VERIFY-012 | Which documented API operations are intended to be in project test scope beyond API-001–API-017? | No direct SRS OQ | Human scope decision recorded in a future SRS revision/change decision; do not modify SRS silently. |

## References

- `AGENTS.md` — project rules, evidence and test conventions.
- `docs/01-srs.md` — Toolshop SRS v1.1, UI/API scope, traceability and open questions.
- `docs/evidence/openapi.json` — OpenAPI 3.2.0, API version 5.0.0.
- `docs/evidence/feature-inventory.md` and screenshots under `docs/evidence/` — observed UI routes, controls and states.
- `package.json`, `playwright.config.js`, `tests/example.spec.js`, `.github/workflows/playwright.yml` — current QA implementation/configuration.
- `docs/00-ai-usage-log.md`, `docs/00-ai-review-log.md` — AI assistance and review history.
- [Practice Software Testing documentation](https://testsmith-io.github.io/practice-software-testing/#/) — official supporting documentation; detailed target-version architecture sections were not independently accessed in this assessment.
