# Toolshop — Interfaces and Integration Points (A6-R1 Corrections Applied)

## 1. Purpose and scope

This specification organizes the customer-facing interface subset selected by SRS v1.1 API-001 through API-017 into reviewable contracts and integration seams. It supports traceable contract-test design and separates captured UI evidence from the API description. Scope is Practice Software Testing Toolshop: the feature inventory describes the normal browser application as v2.5; the checked-in OpenAPI identifies API version 5.0.0. Their release correspondence is not established.

The SRS defines requirements, `docs/02-architecture.md` describes documented components and boundaries, and `docs/03-data-model.md` supplies conceptual entities and source reconciliation. OpenAPI statements below are specification facts, not runtime conformance claims. The checked-in OpenAPI contract does not, by itself, prove that the observed browser frontend calls each documented endpoint. No live API calls were made for this draft.

Evidence labels: **[Contract]** checked-in OpenAPI; **[Observed]** feature inventory/screenshots; **[Official Documentation]** official Sprint 5 material; **[Inferred]** conceptual relationship; **[verify]** unresolved. Request/response media types below are stated when explicit in OpenAPI. Object properties without a schema `required` list are not treated as required. OpenAPI responses without `content` have no documented body here.

## 2. Interface inventory

| Interface ID | Interface name | Interface type | Provider | Consumer | OpenAPI operation(s) | SRS IDs | Evidence status |
|---|---|---|---|---|---|---|---|
| IF-01 | Customer login | REST API / Authentication boundary | Toolshop API | API consumer; UI mapping [verify] | `login-customer` — POST `/users/login` | API-001; FR-AUTH-029, FR-AUTH-031 | [Contract], UI [Observed] |
| IF-02 | Customer registration | REST API | Toolshop API | API consumer; UI mapping [verify] | `storeUser` — POST `/users/register` | API-002; FR-AUTH-008 | [Contract], UI [Observed] |
| IF-03 | Current customer profile | REST API / Authentication boundary | Toolshop API | Authenticated API consumer | `get-current-customer-info` — GET `/users/me` | API-003; FR-AUTH-030, FR-ACCOUNT-001 | [Contract], UI [Observed] |
| IF-04 | Product catalogue | REST API | Toolshop API | API consumer; catalogue UI mapping [verify] | `getProducts` — GET `/products` | API-004; FR-CAT-004, FR-CAT-007, FR-CAT-010 | [Contract], UI [Observed] |
| IF-05 | Product search | REST API | Toolshop API | API consumer; search UI mapping [verify] | `searchProduct` — GET `/products/search` | API-005; FR-CAT-001 | [Contract], UI [Observed] |
| IF-06 | Product details | REST API | Toolshop API | API consumer; product UI mapping [verify] | `getProduct` — GET `/products/{productId}` | API-006; FR-PROD-001, FR-PROD-004, FR-PROD-006, FR-PROD-007 | [Contract], UI [Observed] |
| IF-07 | Product specifications | REST API | Toolshop API | API consumer; product UI mapping [verify] | `getProductSpecs` — GET `/products/{productId}/specs` | API-007; FR-PROD-009 | [Contract], UI [Observed] |
| IF-08 | Create cart | REST API | Toolshop API | API consumer; UI mapping [verify] | `createCart` — POST `/carts` | API-008 | [Contract] |
| IF-09 | Add cart item | REST API | Toolshop API | API consumer; product/checkout UI mapping [verify] | `addItem` — POST `/carts/{id}` | API-009; FR-PROD-014, FR-CHECK-003 | [Contract], UI [Observed] |
| IF-10 | Retrieve cart | REST API | Toolshop API | API consumer; checkout UI mapping [verify] | `getCart` — GET `/carts/{cartId}` | API-010 | [Contract], UI [Observed] |
| IF-11 | Update cart quantity | REST API | Toolshop API | API consumer; checkout UI mapping [verify] | `updateCartQuantity` — PUT `/carts/{cartId}/product/quantity` | API-011; FR-CHECK-005 | [Contract], UI [Observed] |
| IF-12 | Remove cart item | REST API | Toolshop API | API consumer; checkout UI mapping [verify] | `deleteProductFromCart` — DELETE `/carts/{cartId}/product/{productId}` | API-012; FR-CHECK-006 | [Contract], UI [Observed] |
| IF-13 | Add favorite | REST API / Authentication boundary | Toolshop API | Authenticated API consumer | `storeFavorite` — POST `/favorites` | API-013; FR-PROD-015, FR-ACCOUNT-004 | [Contract], UI [Observed] |
| IF-14 | List invoices | REST API / Authentication boundary | Toolshop API | Authenticated API consumer | `getInvoices` — GET `/invoices` | API-014; FR-ACCOUNT-006 | [Contract], UI [Observed] |
| IF-15 | Submit guest invoice | REST API | Toolshop API | API consumer; checkout UI mapping [verify] | `storeGuestInvoice` — POST `/invoices/guest` | API-015; FR-CHECK-015, FR-CHECK-024, FR-CHECK-033 | [Contract], UI [Observed] |
| IF-16 | Logout | REST API / Authentication boundary | Toolshop API | Authenticated API consumer | `logOut` — GET `/users/logout` | API-016 | [Contract] |
| IF-17 | Contact message submission | REST API | Toolshop API | API consumer; Contact UI mapping [verify] | `sendMessage` — POST `/messages` | API-017 | [Contract], UI [Observed] |
| IF-18 | Customer-facing browser UI | Browser/UI boundary | Toolshop web application | Guest or signed-in browser user | None established | FR-AUTH-001–028, FR-CAT-001–022, FR-PROD-001–019, FR-CHECK-001–035, FR-ACCOUNT-001–007, FR-CONTACT-001–011 | [Observed] |

The 17 API interfaces are the selected SRS subset, not all 81 OpenAPI operations. Administrative and supplementary documented capabilities (including brands/categories administration, TOTP, reports, and SSE sales stream) are outside this customer interface inventory. Their runtime use is not asserted.

## 3. Detailed interface specifications

The entries below use the same fields in compact form: request, response, authentication, errors, proposed contract tests, and integration notes. Test ideas are proposals only and have not been implemented or run. All schema property names and types are from the named OpenAPI operation or referenced component.

### IF-01 — Customer login

**Identification.** Purpose: exchange account credentials for a token. Provider: API; consumer: API client. Related process: Authentication. Requirements: API-001; FR-AUTH-029, FR-AUTH-031. Evidence: [Contract]; login page/control [Observed], endpoint mapping [verify].

**Request.** `POST /users/login`; JSON `application/json`. Body schema `AccountRequest`; body requiredness is not declared. Required fields: `email` string, `password` string. No constraints are declared.

**Response.** `200` JSON `TokenResponse`: `access_token` string, `token_type` string, `expires_in` number (properties not marked required). No response headers documented.

**Authentication.** No security requirement declared; do not infer public access as a runtime fact. `200` contract returns `token_type` example `Bearer`; this is a response value, not request security declaration.

**Errors.** `400` description “Invalid or expired token” (no schema); `401` `UnauthorizedResponse` with string `message`; `403` description “Account disabled” (no schema); `423` description “Account locked, too many failed attempts” (no schema). Other errors not specified.

**Proposed contract tests.** IF-01-CT-01: prerequisite: use a project-owned test account with credentials confirmed valid for the approved test environment; account availability and credential provisioning are `[verify]` because no fixture mechanism is documented. Submit its email/password; expect documented 200 and JSON object with `access_token`/`token_type` strings and `expires_in` number. Keep credentials out of source/logs and isolate the account from real users (API-001). IF-01-CT-02 is an exploratory validation probe: omit `password`; expected status/body `[verify]` because requestBody.required and a missing-property response are not specified. Confirm the API-owner validation contract before defining an executable assertion (API-001).

**Integration notes and risks.** Token handling may precede IF-03/IF-13/IF-14/IF-16 for an authenticated client [Inferred]. UI submission mapping and token lifecycle [verify].

### IF-02 — Customer registration

**Identification.** Purpose: create customer account. Provider: Toolshop API; consumer: API client. Related process: registration. Requirements: API-002; FR-AUTH-008. Evidence: [Contract]; registration form [Observed], browser-to-operation mapping [verify].

**Request.** `POST /users/register`; required JSON body `UserRequest`. Required: `first_name` string (max 40), `last_name` string (max 20), `email` string/email (max 256), `password` string/password (minLength 8; description says uppercase, lowercase, number, symbol). Optional/not required by schema: `address` object with `street` string max 70, `house_number` string max 10, `city`/`state`/`country` strings max 40, `postal_code` string max 10; `phone` string max 24; `dob` string/date, description says valid date between 18 and 75 years ago. Nested address has no required list.

**Response.** `201` JSON `UserResponse`: `first_name`, `last_name`, `email`, `dob`, `id`, `created_at` strings; `address` object (`street`, `city`, `country` strings; `house_number`, `state`, `postal_code` string or null); `phone` string/null; `provider` string/null; `totp_enabled`, `enabled` booleans; `failed_login_attempts` integer/null. No response property required list.

**Authentication.** No security requirement declared. This does not establish runtime guest registration access.

**Errors.** `400` and `403` descriptions only, no body schema; `401` `UnauthorizedResponse` (`message` string); `409` documented `oneOf` conflict object (field-to-string-array or object with string `message`); `422` referenced `UnprocessableEntityResponse` without content schema. Other errors not specified.

**Proposed contract tests.** IF-02-CT-01: prerequisite: use only a project-owned registration identity with unique test data in an approved test environment. Account ownership, data isolation, and cleanup method are `[verify]`; do not use a real user's details. Submit the four schema-required properties using valid types/constraints; expect documented 201 and `UserResponse` schema (API-002). IF-02-CT-02 is an exploratory validation probe: set `first_name` beyond maxLength 40; expected status/body `[verify]` because the contract does not map that violation to a response. Confirm validation behavior with the API owner or authorized runtime evidence before making a pass/fail contract assertion (API-002).

**Integration notes and risks.** UI inventory lists more required fields than `UserRequest` marks required. UI/API mapping and successful registration behavior are unresolved; preserve this discrepancy for SRS owner review.

### IF-03 — Current customer profile

**Identification.** Purpose: retrieve current customer. Provider: Toolshop API; consumer: authenticated API client. Related process: authentication/current-user retrieval. Requirements: API-003; FR-AUTH-030, FR-ACCOUNT-001. Evidence: [Contract]; account screen [Observed], browser-to-operation mapping [verify].

**Request.** `GET /users/me`; no parameters or body documented.

**Response.** `200` JSON `UserResponse` fields as detailed in IF-02. `401` error below.

**Authentication.** Operation security explicitly requires `apiAuth` HTTP bearer token. No role/permission description is declared; authentication is specified, authorization role is not.

**Errors.** `401` `UnauthorizedResponse`, object with string `message`. Other errors not specified.

**Proposed contract tests.** IF-03-CT-01: prerequisite: use a valid bearer token obtained for a project-owned test account in the approved test environment (or a human-approved token fixture; repository fixture mechanism `[verify]`). Do not expose token values. Expect documented 200 and `UserResponse` schema (API-003). IF-03-CT-02: omit bearer credential; expect documented 401 and string `message` (API-003).

**Integration notes and risks.** Relationship to account/profile UI and data freshness [verify].

### IF-04 — Product catalogue

**Identification.** Purpose: retrieve paginated catalogue. Provider: Toolshop API; consumer: API client; catalogue UI mapping [verify]. Related process: product catalogue. Requirements: API-004; FR-CAT-004, FR-CAT-007, FR-CAT-010. Evidence: [Contract], catalogue pages [Observed], mapping [verify].

**Request.** `GET /products`. Optional query strings: `by_brand`, `by_category`, `is_rental`, `between`, `sort`; optional integer `page`. `between` description gives `price,10,30`; `sort` description gives name/price asc/desc examples. No request body.

**Response.** `200` JSON paginated object: integer `current_page`, `from`, `last_page`, `per_page`, `to`, `total`; `data` array of `ProductResponse` (see IF-06). No properties marked required.

**Authentication.** No security declaration; effective runtime access [verify].

**Errors.** `404` `ItemNotFoundResponse` with string `message`; `405` `MethodNotAllowedResponse` with string `message`. Other errors not specified.

**Proposed contract tests.** IF-04-CT-01: request without filters; expect 200 and pagination fields plus `data` array (API-004). IF-04-CT-02: include optional `page` integer and `sort` value from documented example; expect 200 with same schema (API-004). No result ordering/meaning oracle is specified.

**Integration notes and risks.** UI filter/sort effects and query encoding [verify].

### IF-05 — Product search

**Identification.** Purpose: search catalogue. Provider: Toolshop API; consumer: API client; browser search-control mapping [verify]. Related process: catalogue search. Requirements: API-005; FR-CAT-001. Evidence: [Contract], search control [Observed], mapping/results [verify].

**Request.** `GET /products/search`; required query `q` string; optional `page` integer; no body.

**Response.** `200` JSON paginated product object with integer `current_page`, `from`, `last_page`, `per_page`, `to`, `total`, and `data` array of `ProductResponse` (IF-06).

**Authentication.** No security declaration; runtime access [verify].

**Errors.** `404` `ItemNotFoundResponse` (`message` string); `405` `MethodNotAllowedResponse` (`message` string). Other errors not specified.

**Proposed contract tests.** IF-05-CT-01: include required query parameter `q`; expect documented 200 paginated response schema (API-005). IF-05-CT-02 is an exploratory validation probe: omit required `q`; expected status/body `[verify]` because no response for a missing query parameter is documented. Confirm framework/API-owner behavior before treating this as an executable contract assertion (API-005).

**Integration notes and risks.** Search match semantics and no-results behavior are not defined by this interface’s response schema.

### IF-06 — Product details

**Identification.** Purpose: retrieve a product by identifier. Provider: Toolshop API; consumer: API client; product-page mapping [verify]. Related process: product details. Requirements: API-006; FR-PROD-001, FR-PROD-004, FR-PROD-006, FR-PROD-007. Evidence: [Contract], product page [Observed], mapping [verify].

**Request.** `GET /products/{productId}`; required path `productId` string; no body.

**Response.** `200` JSON `ProductResponse`: `id`, `name`, `description` strings; `price` number; `is_location_offer`, `is_rental`, `in_stock`, `is_eco_friendly` booleans; `co2_rating` string; nested `brand` `BrandResponse`, `category` `CategoryResponse`, and `product_image` `ImageResponse`. No `ProductResponse` properties are marked required. Nested component properties are detailed under [Shared nested response schemas](#shared-nested-response-schemas): `BrandResponse` (`id`, `name`, `slug` strings); `CategoryResponse` (`id` string, `parent_id` string/null, `name` and `slug` strings, `sub_categories` array of recursive `CategoryResponse`); `ImageResponse` properties `by_name`, `by_url`, `source_name`, `source_url`, `file_name`, `title`, and `id`, all strings. None of these nested component properties are marked required; no formats are declared.

**Authentication.** No security declaration; runtime access [verify].

**Errors.** `404` `ItemNotFoundResponse` (`message` string); `405` `MethodNotAllowedResponse` (`message` string). Other errors not specified.

**Proposed contract tests.** IF-06-CT-01: request a known product ID; expect 200 and ProductResponse property types/nested objects (API-006). IF-06-CT-02: request an identifier confirmed absent from controlled fixture; expect documented 404 with string `message` (API-006). Avoid live data mutation.

**Integration notes and risks.** Product display association and current availability values are runtime matters [verify]. Specifications are a separate IF-07 operation.

### IF-07 — Product specifications

**Identification.** Purpose: retrieve specifications for a product. Provider: Toolshop API; consumer: API client; browser product-page mapping [verify]. Related process: product details. Requirements: API-007; FR-PROD-009. Evidence: [Contract], specifications section [Observed], mapping [verify].

**Request.** `GET /products/{productId}/specs`; required path `productId` string; no body.

**Response.** `200` JSON array of `ProductSpecResponse`: `id`, `product_id`, `spec_name`, `spec_value` strings; `spec_unit` string/null. No error responses are listed for this operation.

**Authentication.** No security declaration; runtime access [verify].

**Errors.** No error status documented. Error behavior is unspecified by this operation.

**Proposed contract tests.** IF-07-CT-01: request a product identifier available in approved controlled test data; expect documented 200 array whose items conform to `ProductSpecResponse` (API-007). IF-07-CT-02 is an exploratory validation probe: request a controlled product known to have no specs; expected response contents/status `[verify]` because the operation only defines a 200 array schema and does not specify the no-spec case. Confirm with the API owner or authorized runtime evidence before asserting an empty array/status (API-007).

**Integration notes and risks.** The contract alone does not say whether every product has specifications.

### IF-08 — Create cart

**Identification.** Purpose: create a cart identifier. Provider: Toolshop API; consumer: API client; UI-to-operation mapping [verify]. Related process: cart creation. Requirements: API-008. Evidence: [Contract].

**Request.** `POST /carts`; no request body or parameters documented.

**Response.** `201` JSON object `CartCreatedResponse` with `id` string (not marked required).

**Authentication.** No security declaration; runtime access [verify].

**Errors.** `404` `ItemNotFoundResponse` (`message` string); `405` `MethodNotAllowedResponse` (`message` string); `422` listed with no response content schema. Other errors not specified.

**Proposed contract test.** IF-08-CT-01: verify the documented response contract is 201 with an `application/json` object schema declaring `id` as a string (API-008). For a runtime response, `id` presence is `[verify]` because the OpenAPI schema does not list it as required. The schema permits additional properties; no distinct stronger response-shape assertion is supported by this contract.

**Integration notes and risks.** Cart ID handoff to IF-09–IF-12 is a logical API relationship [Inferred]; UI storage/ownership [verify].

### IF-09 — Add cart item

**Identification.** Purpose: submit product and quantity to cart. Provider: Toolshop API; consumer: API client; product/checkout UI mapping [verify]. Related process: cart management. Requirements: API-009; FR-PROD-014, FR-CHECK-003. Evidence: [Contract], add-to-cart control [Observed], endpoint mapping [verify].

**Request.** `POST /carts/{id}`; required path `id` string. Required JSON body: `product_id` string, `quantity` integer. No numeric bounds documented.

**Response.** `200` JSON object with `result` string (example “item added or updated”; property not marked required).

**Authentication.** No security declaration; runtime access [verify].

**Errors.** `404` `ItemNotFoundResponse` (`message` string); `405` `MethodNotAllowedResponse` (`message` string); `422` listed without response content schema. Other errors not specified.

**Proposed contract tests.** IF-09-CT-01: prerequisite: use a cart and product from approved project-owned controlled test data; cart/product provisioning and cleanup mechanisms are `[verify]`. Submit required `product_id` and integer `quantity`; expect documented 200 and string `result` (API-009). IF-09-CT-02 is an exploratory validation probe: omit required `quantity`; expected status/body `[verify]`. Although 422 is listed, OpenAPI does not tie it to this violation or provide a body schema. Confirm with the API owner before implementing a status/body assertion (API-009).

**Integration notes and risks.** Valid quantity range, inventory interactions, and repeat-add semantics are not contract-defined.

### IF-10 — Retrieve cart

**Identification.** Purpose: retrieve documented cart representation. Provider: Toolshop API; consumer: API client; checkout UI mapping [verify]. Related process: cart retrieval. Requirements: API-010; checkout UI [Observed], mapping [verify].

**Request.** `GET /carts/{cartId}`; required path `cartId` string; no body.

**Response.** `200` JSON `CartResponse` with string `id` (not marked required). No item/price/quantity properties are documented in this schema.

**Authentication.** No security declaration; runtime access [verify].

**Errors.** `404` `ItemNotFoundResponse` (`message` string); `405` `MethodNotAllowedResponse` (`message` string). Other errors not specified.

**Proposed contract tests.** IF-10-CT-01: request an existing controlled cart; expect 200 object with string `id` (API-010). IF-10-CT-02: request a confirmed absent cart ID; expect 404 object with string `message` (API-010).

**Integration notes and risks.** SRS OQ-API-02 notes response incompleteness relative to captured cart UI. Do not assert cart lines or totals from this schema.

### IF-11 — Update cart quantity

**Identification.** Purpose: submit a product quantity update. Provider: Toolshop API; consumer: API client; checkout UI mapping [verify]. Related process: cart management. Requirements: API-011; FR-CHECK-005. Evidence: [Contract], quantity control [Observed], mapping [verify].

**Request.** `PUT /carts/{cartId}/product/quantity`; required path `cartId` string. Required JSON body: `product_id` string, `quantity` integer; no quantity bounds documented.

**Response.** `200` JSON `UpdateResponse` with boolean `success` (not marked required).

**Authentication.** No security declaration; runtime access [verify].

**Errors.** `404` `ResourceNotFoundResponse` (`message` string); `405` `MethodNotAllowedResponse` (`message` string); `422` no response content schema. Other errors not specified.

**Proposed contract tests.** IF-11-CT-01: prerequisite: use a project-owned controlled cart containing the identified product; provisioning and cleanup mechanisms are `[verify]`. Send required `product_id` and integer `quantity`; expect documented 200 and boolean `success` (API-011). IF-11-CT-02 is an exploratory boundary probe: try a quantity boundary selected by the API owner. Expected status/body and accepted range `[verify]` because no minimum or maximum is documented. Obtain API-owner clarification or authorized runtime evidence before defining the assertion (API-011).

**Integration notes and risks.** Cart recalculation and UI totals are not represented in the documented response schema.

### IF-12 — Remove cart item

**Identification.** Purpose: remove identified product from cart. Provider: Toolshop API; consumer: API client; checkout UI mapping [verify]. Related process: cart management. Requirements: API-012; FR-CHECK-006. Evidence: [Contract], remove control [Observed], mapping [verify].

**Request.** `DELETE /carts/{cartId}/product/{productId}`; required path parameters `cartId` and `productId`, both strings; no body.

**Response.** `204` no content documented.

**Authentication.** No security requirement declared despite a documented 401 response. Do not infer bearer requirement from 401. Runtime security declaration/behavior [verify].

**Errors.** `401` `UnauthorizedResponse` (`message` string); `404` `ResourceNotFoundResponse` (`message` string); `405` `MethodNotAllowedResponse` (`message` string); `409` and `422` listed without response content schema.

**Proposed contract tests.** IF-12-CT-01: prerequisite: use a project-owned cart/item created for the test and a documented cleanup plan `[verify]`; expect documented 204 with no response body (API-012). IF-12-CT-02 is an exploratory security probe: omit credentials; expected status/body `[verify]`. A 401 response is listed, but the operation declares no `apiAuth` requirement, so confirm intended authentication behavior with the API owner before asserting that omission must yield 401 (API-012).

**Integration notes and risks.** Security declaration is ambiguous; UI-visible resulting state is not specified by the API response.

### IF-13 — Add favorite

**Identification.** Purpose: associate a product as a favorite. Provider: Toolshop API; consumer: authenticated API client; favorite UI mapping [verify]. Related process: favorites. Requirements: API-013; FR-PROD-015, FR-ACCOUNT-004. Evidence: [Contract], favorite UI [Observed], mapping [verify].

**Request.** `POST /favorites`; required JSON body `FavoriteRequest` reference; property `product_id` string, but component has no required list. Body required.

**Response.** `200` JSON `FavoriteResponse`: string properties `product_id`, `user_id`, `id`; none marked required.

**Authentication.** Explicit `apiAuth` HTTP bearer security. No role/permission detail declared.

**Errors.** `401` `UnauthorizedResponse` (`message` string); `404` `ItemNotFoundResponse` (`message` string); `405` `MethodNotAllowedResponse` (`message` string); `409` JSON oneOf: field-to-string-array object or object with string `message`; `422` listed without response content schema.

**Proposed contract tests.** IF-13-CT-01: prerequisite: use a valid bearer token for a project-owned test account and a suitable controlled product; token provisioning, product choice, favorite isolation, and cleanup method are `[verify]`. Do not use real-user data or expose tokens. Send string `product_id`; expect documented 200 and string `product_id`, `user_id`, and `id` properties (API-013). IF-13-CT-02: omit bearer credential; expect documented 401 and string `message` (API-013). Missing `product_id` is not asserted because its requiredness is not declared.

**Integration notes and risks.** Duplicate behavior may have 409 contract but exact favorite-specific reason is not specified by response schema.

### IF-14 — List invoices

**Identification.** Purpose: return paginated invoice records. Provider: Toolshop API; consumer: authenticated API client; invoices UI mapping [verify]. Related process: account invoice retrieval. Requirements: API-014; FR-ACCOUNT-006. Evidence: [Contract], invoices navigation [Observed], page mapping [verify].

**Request.** `GET /invoices`; optional query `page` integer; no body.

**Response.** `200` JSON paginated invoice object: integer `current_page`, `from`, `last_page`, `per_page`, `to`, `total`; `data` array of `InvoiceResponse`. No pagination object properties are marked required. `InvoiceResponse` has string `id`, `user_id`, `invoice_date`, `invoice_number`, `billing_street`, `billing_city`, `billing_country`, `billing_state`, `billing_postal_code`, `status`, `status_message`, `created_at`; numeric `additional_discount_percentage`, `additional_discount_amount`, `subtotal`, `total`; and `invoicelines` array of `InvoiceLineResponse`. No `InvoiceResponse` properties are marked required. Each `InvoiceLineResponse` has string `id`, `invoice_id`, `product_id`; numeric `unit_price`, `discount_percentage`, `discounted_price`; integer `quantity`; and nested `product` `ProductResponse`. No line properties are marked required. The nested ProductResponse and its BrandResponse/CategoryResponse/ImageResponse fields are detailed in [Shared nested response schemas](#shared-nested-response-schemas). No formats are declared for these response properties.

**Authentication.** Explicit `apiAuth` HTTP bearer security. No role/permission detail declared.

**Errors.** `401` `UnauthorizedResponse` (`message` string); `404` `ItemNotFoundResponse` (`message` string); `405` `MethodNotAllowedResponse` (`message` string).

**Proposed contract tests.** IF-14-CT-01: prerequisite: use a valid bearer token for a project-owned test account; whether that account needs existing invoice data depends on the test assertion (the documented `data` value is an array and may be empty). Token/account provisioning is `[verify]`; isolate account data and do not expose tokens. Request with or without optional integer `page`; expect documented 200 pagination schema and `data` array (API-014). IF-14-CT-02: omit bearer credential; expect documented 401 with string `message` (API-014).

**Integration notes and risks.** UI invoice list contents and pagination journey remain unverified. Invoice data is user-linked in the schema; authorization scope semantics are not described.

### IF-15 — Submit guest invoice

**Identification.** Purpose: submit guest invoice data. Provider: Toolshop API; consumer: API client; checkout UI mapping [verify]. Related process: guest invoice submission. Requirements: API-015; FR-CHECK-015, FR-CHECK-024, FR-CHECK-033. Evidence: [Contract], guest/billing/payment UI states [Observed], mapping and successful purchase [verify].

**Request.** `POST /invoices/guest`; required JSON body schema `allOf`: required `InvoiceRequest` fields `billing_street`, `billing_city`, `billing_state`, `billing_country`, `billing_postal_code` (strings), `payment_method` (string enum `bank-transfer`, `cash-on-delivery`, `credit-card`, `buy-now-pay-later`, `gift-card`), `payment_details` (object matching one of `BankTransferDetails`, `CreditCardDetails`, `GiftCardDetails`, `BuyNowPayLaterDetails`, or `CashOnDeliveryDetails`), and `cart_id` string; plus `guest_email` string/email, `guest_first_name` string, `guest_last_name` string. The three guest fields are not listed as required in the added allOf object. Payment components have no required-property lists: `BankTransferDetails` has string `bank_name`, `account_name`, `account_number`; `CreditCardDetails` has string `credit_card_number`, `expiration_date`, `cvv`, `card_holder_name`; `GiftCardDetails` has string `gift_card_number`, `validation_code`; `BuyNowPayLaterDetails` has string `monthly_installments`; `CashOnDeliveryDetails` is an object schema with the description “Placeholder for Cash on Delivery payment method” and no properties. No further field constraints or formats are declared in these payment detail components.

**Response.** `200` JSON `InvoiceResponse` with the complete property list and nested `InvoiceLineResponse` structure documented in IF-14. This is the same shared OpenAPI component response schema; it documents a response contract only, not payment success or purchase completion.

**Authentication.** No security declaration; operation name indicates guest but does not itself prove runtime access behavior.

**Errors.** `422` listed without response content schema. Other errors not specified.

**Proposed contract tests.** IF-15-CT-01: prerequisite: use a suitable cart ID and non-sensitive payment-detail test values in an approved controlled environment; cart provisioning, supported safe payment data, and cleanup are `[verify]`. Construct `payment_details` from one of the exact component schemas above and choose a documented `payment_method`; expect documented 200 and `InvoiceResponse` schema (API-015). IF-15-CT-02 is an exploratory validation probe: send an unsupported `payment_method` value; expected status/body `[verify]`. Although 422 is listed, OpenAPI does not map this invalid enum to that response or define its body. Confirm with the API owner or authorized runtime evidence before asserting an error (API-015).

**Integration notes and risks.** This contract does not establish a provider boundary, charge, payment authorization, invoice finality, UI/API mapping, or successful end-to-end checkout. Data dependency on cart creation/add/update is a logical relationship [Inferred].

### IF-16 — Logout

**Identification.** Purpose: request logout. Provider: Toolshop API; consumer: authenticated API client. Related process: authentication/session handling. Requirements: API-016. Evidence: [Contract]; UI logout mapping [verify].

**Request.** `GET /users/logout`; no parameters/body.

**Response.** `200` JSON object with string `message` (example `Successfully logged out`); property not marked required.

**Authentication.** Explicit `apiAuth` HTTP bearer security. No role/permission description.

**Errors.** `400` description only, no schema; `401` `UnauthorizedResponse` with string `message`.

**Proposed contract tests.** IF-16-CT-01: prerequisite: use a valid bearer token for a project-owned test account in the approved environment; use a disposable/isolated test session because logout may affect subsequent requests. Token provisioning and cleanup are `[verify]`; do not log token values. Expect documented 200 with string `message` (API-016). IF-16-CT-02: omit bearer credential; expect documented 401 with string `message` (API-016). Token revocation semantics are not part of this response-schema oracle.

**Integration notes and risks.** Client token cleanup and whether the server invalidates token [verify].

### IF-17 — Contact message submission

**Identification.** Purpose: submit a contact message. Provider: Toolshop API; consumer: API client; Contact form mapping [verify]. Related process: contact message submission. Requirements: API-017. Evidence: [Contract], contact form and required-field UI errors [Observed], UI/API mapping [verify].

**Request.** `POST /messages`; required JSON `ContactRequest`. Required: `subject` string max 120, `message` string max 250. `name` string max 120 and `email` string max 256 are not schema-required; email description says required when not authenticated. No `format: email` is declared for this property.

**Response.** `200` JSON object with boolean `success` (not marked required).

**Authentication.** No security declaration. Conditional email description is schema text, not an operation security declaration; effective auth behavior [verify].

**Errors.** `404` `ResourceNotFoundResponse` (`message` string); `405` `MethodNotAllowedResponse` (`message` string). Other errors not specified.

**Proposed contract tests.** IF-17-CT-01: submit required `subject` and `message` strings conforming to declared maxLength constraints; expect documented 200 with boolean `success` (API-017). Do not infer that the Contact UI invokes this operation. IF-17-CT-02 is an exploratory validation probe: submit `message` longer than maxLength 250; expected status/body `[verify]` because no validation response for that violation is documented. Confirm the validation contract with the API owner or authorized runtime evidence before implementing a pass/fail assertion (API-017).

**Integration notes and risks.** Contact UI attachment control is not represented in ContactRequest; UI/API relationship, attachment handling, persistence, email delivery, and valid submission outcome [verify]. This is distinct from the Sprint 5 chat feature.

### IF-18 — Customer-facing browser UI boundary

**Identification.** Purpose: capture the boundary through which guest and signed-in users interact with the documented pages and controls. Provider: normal Toolshop web application; consumer: browser user. Related process/components: login/register, catalogue/product detail, cart/checkout, account, contact. Related functional requirements: FR-AUTH-001–034, FR-CAT-001–022, FR-PROD-001–019, FR-CHECK-001–035, FR-ACCOUNT-001–007, FR-CONTACT-001–011 (existing contiguous IDs in SRS v1.1). Evidence: [Observed] feature inventory and screenshots.

**Request.** Browser navigation, form entry, and control activation are recorded in `docs/evidence/feature-inventory.md`; no browser-to-API HTTP operation is established by those captures. Exact client request payloads and network destinations are [verify].

**Response.** Observed pages, labels, validation states, and navigation are in the feature inventory. Successful purchase and successful contact submission outcomes are not evidenced. No API response is assigned to a UI action.

**Authentication.** UI evidence contains guest and signed-in states. Exact session mechanism and mapping to `apiAuth` are [verify].

**Errors.** Captured UI validation messages are in feature inventory and associated FRs. They are not asserted as API error responses. Network/runtime errors are not specified by captured evidence.

**Proposed UI/API Integration Discovery.** IF-18-CT-01: [verify] correlate a controlled UI action with browser network evidence in normal Toolshop; identify endpoint/request only after capture. IF-18-CT-02: [verify] compare a controlled UI response state with an API response only after that relationship is proven. These are discovery proposals, not API contract tests; they have no asserted HTTP status and are excluded from the API contract-test count.

**Integration notes and risks.** UI and API are separate evidence layers. Contact and checkout journey mappings, identity/session coupling, and all specific endpoint calls require network evidence or authoritative implementation documentation.

### Shared nested response schemas

The following OpenAPI components are referenced from IF-06 and IF-14. Their properties are all optional at the schema level because none of these component schemas defines a `required` list. No formats or additional constraints are declared for these properties.

| Component | Properties and types |
|---|---|
| `ProductResponse` | `id`, `name`, `description`, `co2_rating`: string; `price`: number; `is_location_offer`, `is_rental`, `in_stock`, `is_eco_friendly`: boolean; `brand`: `BrandResponse`; `category`: `CategoryResponse`; `product_image`: `ImageResponse`. |
| `BrandResponse` | `id`, `name`, `slug`: string. |
| `CategoryResponse` | `id`, `name`, `slug`: string; `parent_id`: string or null; `sub_categories`: array of `CategoryResponse` (recursive reference). |
| `ImageResponse` | `by_name`, `by_url`, `source_name`, `source_url`, `file_name`, `title`, `id`: string. |
| `InvoiceLineResponse` | `id`, `invoice_id`, `product_id`: string; `unit_price`, `discount_percentage`, `discounted_price`: number; `quantity`: integer; `product`: `ProductResponse`. |

These are response properties only. The OpenAPI does not mark them required and their examples, where present in component definitions, are illustrative values rather than fixed expected data.

## 4. Cross-interface integration flows

These are contract-supported logical sequences where indicated, not verified end-to-end runtime journeys.

| Flow | Interfaces and supported ordering | Evidence boundary |
|---|---|---|
| Registration and login | IF-02 account creation, then IF-01 credential exchange is a conceptual sequence [Inferred]; API contract defines each independently. | Registration UI and login UI are [Observed]. API ordering and UI-to-endpoint calls [verify]. |
| Current user | IF-01 returns token-shaped response; IF-03 is explicitly bearer-protected. Using IF-01 token with IF-03 is a logical relationship [Inferred]. | Token issuance/acceptance lifecycle and frontend use [verify]. |
| Catalogue and product details | IF-04 or IF-05 returns ProductResponse items; IF-06 retrieves an identified product; IF-07 retrieves its specs. | API schemas support shared product identity [Contract]. UI journeys are [Observed], endpoint calls [verify]. |
| Cart | IF-08 returns cart `id`; IF-09 adds item, IF-10 reads cart, IF-11 updates quantity, IF-12 removes item. | Sequence is a logical API relationship [Inferred]. UI displays cart and controls [Observed], but mapping, persistence, and resulting line totals [verify]. |
| Invoice / guest invoice | IF-15 accepts `cart_id`, billing, payment method/details and guest identity fields; IF-14 lists invoices under bearer auth. | Schema relationship only. No successful purchase, charge, invoice status transition, or payment lifecycle is claimed. |
| Favorites | IF-13 requires `apiAuth` and accepts product_id. | Favorite controls/navigation [Observed]. API calls and favorite read/list operation are not included in selected SRS subset; mapping [verify]. |
| Contact message | IF-17 accepts ContactRequest and documents success boolean. | Contact UI and validation [Observed]; submission outcome and endpoint mapping [verify]. No email delivery guarantee. |

## 5. External integration boundaries

| Area | Evidence and boundary assessment |
|---|---|
| Authentication providers / social login | UI inventory observes a `Sign in with Google` button; OpenAPI subset has no OAuth provider/callback operation. Sprint 5 documentation describes social authentication. Provider interaction and deployment availability are [verify]; do not treat Google as a confirmed API boundary. |
| TOTP | OpenAPI documents `setupTotp` — POST `/totp/setup` and `verifyTotp` — POST `/totp/verify` (both `apiAuth` protected), separate from selected customer API-001–017. Official Sprint 5 documentation also lists POST `/totp/login/totp`, which is absent from the checked-in OpenAPI; this is a documentation-set discrepancy, not proof that either operation is deployed. Active TOTP behavior and authenticator integration [verify]. |
| Payment services | Checkout UI observes payment method options; IF-15 accepts payment method/details. No named third-party provider or payment gateway endpoint is established. Charge/authorization/completion [verify]. |
| Email services | ContactRequest and password-related operations exist in the contract, but no email service/provider boundary is named. Delivery behavior [verify]. |
| PDF generation/download | The checked-in OpenAPI documents `downloadPDF` — GET `/invoices/{invoice_number}/download-pdf` and `downloadPDFStatus` — GET `/invoices/{invoice_number}/download-pdf-status`. Each has required string path parameter `invoice_number`, requires `apiAuth`, and lists 200 `application/json` with `InvoiceResponse`, plus 401 `UnauthorizedResponse`, 404 `ItemNotFoundResponse`, and 405 `MethodNotAllowedResponse`. Despite the operation names and Sprint 5 PDF description, the documented 200 content is InvoiceResponse JSON, not a documented PDF media type. Runtime file generation/download behavior and provider [verify]. |
| Contact or chat | Contact form and floating `Open chat` control are observed. `POST /messages` is a documented contact API operation. Chat provider, chat endpoint, and relation of form submission to `sendMessage` are not established. |

Official Sprint 5 – Full Platform source recorded by architecture/data-model evidence: [official Sprint 5 documentation](https://testsmith-io.github.io/practice-software-testing/#/sprints/sprint5?id=sprint-5-full-platform) and repository source [sprint5.md](https://github.com/testsmith-io/practice-software-testing/blob/main/docs/sprints/sprint5.md). Those describe a broader target/platform and do not prove the observed deployment has each feature.

## 6. Interface-to-SRS traceability

| SRS API ID | Related interface ID(s) | OpenAPI operation ID(s) | Coverage status | Notes |
|---|---|---|---|---|
| API-001 | IF-01 | `login-customer` | Covered | Request body requiredness is not declared; its fields are required within schema. |
| API-002 | IF-02 | `storeUser` | Covered | `UserRequest` resolved; required fields captured. |
| API-003 | IF-03 | `get-current-customer-info` | Covered | Explicit apiAuth. |
| API-004 | IF-04 | `getProducts` | Covered | Six optional query parameters and pagination schema. |
| API-005 | IF-05 | `searchProduct` | Covered | Required `q`, optional integer `page`. |
| API-006 | IF-06 | `getProduct` | Covered | ProductResponse resolved. |
| API-007 | IF-07 | `getProductSpecs` | Covered | ProductSpecResponse resolved. |
| API-008 | IF-08 | `createCart` | Covered | Body absent; 201 `id`. |
| API-009 | IF-09 | `addItem` | Covered | Required body fields. |
| API-010 | IF-10 | `getCart` | Covered | Schema exposes only `id`. |
| API-011 | IF-11 | `updateCartQuantity` | Covered | Required body fields. |
| API-012 | IF-12 | `deleteProductFromCart` | Covered | 401 listed with no security declaration. |
| API-013 | IF-13 | `storeFavorite` | Covered | Explicit apiAuth; request property not required in schema. |
| API-014 | IF-14 | `getInvoices` | Covered | Explicit apiAuth and paginated response. |
| API-015 | IF-15 | `storeGuestInvoice` | Covered | allOf and payment detail schemas resolved. |
| API-016 | IF-16 | `logOut` | Covered | Explicit apiAuth. |
| API-017 | IF-17 | `sendMessage` | Covered | ContactRequest resolved; UI mapping remains unresolved. |

All 17 SRS API requirement IDs are represented. No API requirement in the SRS subset is uncovered. Coverage means the interface is described from the checked-in contract; it does not mean runtime conformance or UI integration has been verified.

## 7. Interface risks and open questions

| Risk / question | QA impact | Evidence needed |
|---|---|---|
| Several request body schemas have no explicit `required` on the body (including login) or incomplete required property lists. | Tests can check declared fields/types but cannot assume server rejection rules. | API-owner confirmation or approved validation contract; runtime tests only with authorized test data. |
| Several response object schemas omit property required lists; IF-10 cart contains only `id`. | Overly strict assertions may fail against valid documented schemas; cart UI cannot be derived from API response. | Complete versioned response schemas and API-owner clarification (SRS OQ-API-02). |
| Status-only 422/409 responses have absent/incomplete bodies. | Error body assertions have no reliable oracle. | Documented error schemas and per-operation validation cases (SRS OQ-API-03). |
| IF-12 documents 401 but no security declaration. IF-01/02 and other operations have no security declaration. | Authentication behavior is ambiguous; do not classify them as public or bearer-protected without evidence. | OpenAPI correction or API-owner confirmation plus approved runtime evidence. |
| UI-to-API mapping is unproven across the feature inventory. | UI failures cannot safely be attributed to a specific operation; end-to-end trace coverage is unknown. | Normal-app browser network trace captured during controlled, approved UI actions or authoritative frontend integration documentation. |
| IF-15 is named guest invoice and accepts payment fields, but no provider/transaction semantics are specified. | Contract 200 must not be read as payment or purchase completion. | API-owner lifecycle documentation and approved normal-app verification; no real payment without project authorization. |
| Sprint 5 lists broader social auth, TOTP, PDF and platform features than captured UI/selected API evidence. | Target-version feature scope may differ from observed v2.5 / OpenAPI 5.0.0. | Version mapping and deployment-specific official documentation. |
| `ContactRequest.email` description says required when unauthenticated while property is not in schema `required`; name/email max lengths are given but response validation is not. | Conditional requiredness cannot be represented as a reliable schema assertion. | Clarified request schema/security and error contract. |

