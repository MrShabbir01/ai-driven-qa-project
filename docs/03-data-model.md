# Toolshop Data Flow and Conceptual Data Model

**Status:** Initial AI draft; awaiting human review. This is a conceptual model based on available evidence, not a physical database ERD. No database schema was inspected.

Evidence labels used below: **[Observed]** captured project UI evidence; **[Contract]** checked-in OpenAPI contract; **[Official Documentation]** official Practice Software Testing documentation; **[Inferred]** conceptual interpretation; **[verify]** needs confirmation against the normal live application, API owner, or schema.

## Target Version and Source Reconciliation

Sprint 5 – Full Platform is the selected target, consistent with the owner’s direction and the official Sprint 5 documentation. The official docs describe a wider platform than this project’s current customer-focused SRS and captured UI. They are used to identify relevant conceptual areas, not to assert that every feature or integration is active in the observed deployment. The official architecture material describes the documented design; it does not prove the deployed database schema.

| Area | Sprint 5 / Official Documentation | Current Project Evidence | Modelling Decision |
|---|---|---|---|
| Roles and access | Sprint 5 describes admin dashboard and social auth; official documentation lists admin/customer accounts. | **[Observed]** guest and signed-in customer states; **[Contract]** bearer security on selected user, favorites, invoice and message operations; SRS identifies API consumer and Administrator. No admin UI capture. | Show guest and customer at UI boundary; show API consumer and Administrator only at documented API boundary. Exact runtime authorization [verify]. |
| Authentication | Sprint 5 lists Google/GitHub social login and TOTP. | UI inventory captures Google button only; OpenAPI has users login/register/refresh/logout and TOTP setup/verify, but no documented OAuth paths in the checked-in contract. | Model User and authentication data conceptually; do not draw Google/GitHub provider or TOTP flows as confirmed. Scope mismatch [verify]. |
| Catalogue | Sprint 5 includes products, categories, brands and PIM/admin management. | **[Observed]** catalogue, category and product pages; **[Contract]** ProductResponse nests BrandResponse, CategoryResponse, ImageResponse. | Model Product, Brand and Category. API response nesting supports conceptual association, not physical FK proof. |
| Cart and checkout | Sprint 5 describes cart add/remove/quantity and multiple payment methods. | **[Observed]** checkout UI steps and payment selector; **[Contract]** cart operations and invoice create contracts with cart ID and payment fields. UI-to-API mapping is unproven. | Model Cart, CartItem and Invoice; do not model an external payment provider. Persistence and successful purchase lifecycle [verify]. |
| Orders and invoices | Sprint 5 describes PDF invoices. | **[Observed]** account navigation includes invoices; **[Contract]** InvoiceResponse includes invoice lines and download operations; SRS successful purchase outcome unresolved. | Use Invoice and InvoiceLine terminology from contract. Whether an “order” is a distinct entity is unsupported; do not add Order. PDF generation runtime [verify]. |
| Account/profile | Sprint 5 includes account panel. | **[Observed]** account and profile navigation; **[Contract]** UserRequest/UserResponse includes identity and address fields; detailed profile behavior not captured. | Model User with supported request/response attributes; exact account UI/API association [verify]. |
| Favourites | Sprint 5 includes favorites. | **[Observed]** account navigation to My favorites; **[Contract]** FavoriteRequest has `product_id`; FavoriteResponse has `id`, `product_id`, `user_id`, and endpoint requires `apiAuth`. | Model Favorite linked conceptually to User and Product; relationship is contract-supported but persistence/schema [verify]. |
| Contact messages | Sprint 5 includes chat widget; this is distinct from documented contact form. | **[Observed]** Contact form; **[Contract]** `POST /messages` and authenticated message read/reply/status operations. UI-to-API connection and persistence are not proven. | Model Message; exclude chat widget from flows because project evidence does not establish it. |
| Payment and integrations | Sprint 5 lists payment methods and social auth; no specific external provider is established by the cited evidence. | Payment selector captured and `/payment/check` plus invoice payment fields in OpenAPI; no provider, email integration, or OAuth callback in checked-in contract. | Keep payment method/details inside checkout/invoice flow; no external service entity or flow. Provider and completion [verify]. |
| Persistence and relationships | Official tech material reports a database technology, but not a target schema. | OpenAPI documents resource shapes/IDs; no schema, migrations or database access in project evidence. | Data stores and relationships are logical/inferred; no table, type, index, constraint, or deployed technology claims. |

Sources: [Official architecture documentation](https://testsmith-io.github.io/practice-software-testing/#/architecture), [Sprint 5 – Full Platform](https://testsmith-io.github.io/practice-software-testing/#/sprints/sprint5?id=sprint-5-full-platform), `docs/evidence/openapi.json`, `docs/01-srs.md`, `docs/02-architecture.md`, `docs/evidence/feature-inventory.md`, and captured screenshots in `docs/evidence/`. The SPA pages themselves did not expose readable section content in the browser fetch; official Sprint 5 details above were checked via the corresponding official repository documentation indexed at [sprint5.md](https://github.com/testsmith-io/practice-software-testing/blob/main/docs/sprints/sprint5.md). The official repository documentation is additional design/version evidence, not runtime verification.

## Level-0 Data Flow Diagram

One process represents the Toolshop system. Browser users and documented API actors are external to that process. The diagram does not assert that the observed frontend calls the checked-in API.

```mermaid
flowchart LR
    G[Guest customer] -->|Registration, login, catalogue/search, cart/checkout, contact data| T((0 Toolshop))
    T -->|Product/catalogue results, validation and authentication responses, checkout/account views| G
    C[Registered customer] -->|Credentials/token, profile, favourites, cart/checkout, contact requests| T
    T -->|Authentication/token responses, product details, account/invoice data, cart results| C
    A[API consumer / Administrator role<br/>documented API boundary] -->|Documented API requests; admin operations where authorized| T
    T -->|Documented API responses and resource data| A
```

Guest/customer flows are **[Observed]** at UI level for the recorded screens and **[Contract]** for the corresponding documented API capabilities. The relation between those UI flows and API calls is **[verify]**. API consumer and Administrator are supported by SRS/OpenAPI documentation, but no Administrator UI is evidenced. No external payment, OAuth, email, or database actor is shown because an actual integration is not established. Authentication token details are **[Contract]** at bearer-auth API boundary; browser token handling is **[verify]**.

## Level-1 Data Flow Diagram

Processes decompose the Level-0 boundary. All store flows pass through a process; each store is logical and its persistence implementation is unverified.

```mermaid
flowchart LR
    X[API consumer / Administrator]
    G[Guest] -->|Registration/login data| P1((P1 Authentication and registration))
    C[Registered customer] -->|Registration/login credentials and authentication request| P1
    P1 -->|Auth result / token response| G
    P1 -->|Registration/login/authentication response| C
    X -->|Documented registration/login/logout API operations| P1
    P1 -->|Authentication API responses| X
    P1 <--> D1[(D1 User and auth records)]

    G -->|Catalogue/search request| P2((P2 Catalogue and search))
    C -->|Catalogue/search request| P2
    P2 -->|Products, brands, categories| G
    P2 -->|Products, brands, categories| C
    P2 <--> D2[(D2 Product catalogue)]

    C -->|Product detail / favourite request| P3((P3 Product details and favourites))
    P3 -->|Product detail / favourite result| C
    X -->|Documented product and favourite API operations| P3
    P3 -->|Product detail and favourite API responses| X
    P3 <--> D2
    P3 <--> D5[(D5 Favourites)]

    G -->|Cart, billing, payment selection| P4((P4 Cart and checkout))
    C -->|Cart, billing, payment selection| P4
    P4 -->|Cart and checkout response| G
    P4 -->|Cart and checkout response| C
    P4 <--> D3[(D3 Cart and cart items)]
    P4 -->|Invoice creation request/data| D4[(D4 Invoices and invoice lines)]

    C -->|Current-user profile / invoice request| P5((P5 Customer account and invoices))
    P5 -->|Current-user profile and invoice data| C
    X -->|GET /users/me and invoice API operations| P5
    P5 -->|Current-user and invoice API responses| X
    P5 <--> D1
    P5 <--> D4

    G -->|Contact form data| P6((P6 Contact message handling))
    C -->|Contact form data| P6
    P6 -->|Submission response| G
    P6 -->|Submission response| C
    P6 <--> D6[(D6 Contact messages)]

    X -->|Catalogue and search API operations| P2
    X -->|Cart and invoice-submission API operations| P4
    X -->|Documented message operation| P6
```

The administrator/API-consumer edges represent documented API operations, not confirmed admin or UI journeys. P1 covers registration/login/authentication API operations; current-user/profile retrieval is assigned to P5. P3 shows product-detail and favorite API operations; P5 shows `GET /users/me` and invoice retrieval. P2, P4, and P6 show catalogue, cart/invoice submission, and message operations respectively. These API edges do not assert that the browser UI calls those operations. D1–D6 are **[Inferred]** logical stores: the API exposes resources but does not prove these physical stores exist. P4-to-D4 is supported as a conceptual checkout/invoice relationship by `InvoiceRequest.cart_id` and InvoiceResponse; it does not prove a physical relationship or live UI sequence. P3 uses D2/D5 because FavoriteRequest identifies `product_id` and FavoriteResponse identifies `user_id` and `product_id`. Actual page-to-operation mapping remains **[verify]**.

| ID | Responsibility, inputs and outputs | Evidence and SRS trace |
|---|---|---|
| P1 | Accept customer registration, login, and authentication requests; return validation/authentication results. Current-user/profile retrieval belongs to P5. Inputs: registration fields, credentials, and authentication request. Outputs: registration/login/authentication response. | **[Observed]** auth UI; **[Contract]** registration/login/logout operations and UserRequest/UserResponse. FR-AUTH-001–029, FR-AUTH-031–034; API-001, API-002, API-016. |
| P2 | Find and return catalogue and search results, including product, brand, and category data. Inputs: search/filter/catalogue requests. Outputs: catalogue/search data. | **[Observed]** catalogue/category pages; **[Contract]** product list/search operations. FR-CAT-001–022; API-004–005. |
| P3 | Return product details/specifications and handle documented favorite operations. Inputs: product ID and favorite request. Outputs: product detail/favorite result. | **[Observed]** product detail and My favorites navigation; **[Contract]** product detail/spec and favorite operations. FR-PROD-001–019, FR-ACCOUNT-004; API-006, API-007, API-013. UI/API linkage **[verify]**. |
| P4 | Represent cart changes and checkout/invoice submission. Inputs: cart ID, product ID/quantity, billing and payment data. Outputs: cart response or invoice response where contracted. | **[Observed]** checkout screens/payment selector; **[Contract]** cart operations, invoice operations, payment check. FR-CHECK-001–035; API-008–012, API-015. Purchase completion **[verify]**. |
| P5 | Retrieve and present current-user/profile and invoice information. Inputs: authenticated `GET /users/me` and invoice requests. Outputs: current-user/profile and invoice data. | **[Observed]** My account navigation; **[Contract]** current-user and invoice operations. FR-AUTH-030, FR-ACCOUNT-001–007; API-003, API-014. Exact UI/API mapping **[verify]**. |
| P6 | Accept contact form/message data and return submission response; authenticated message retrieval/status/reply is contract-documented. | **[Observed]** Contact form; **[Contract]** `/messages` operations. FR-CONTACT-001–011; API-017. UI/API linkage and persistence **[verify]**. |

### Logical data stores

| ID | Logical contents | Evidence status |
|---|---|---|
| D1 | User identity/profile fields and authentication-related resource data. | **[Inferred]** from UserRequest/UserResponse, `/users` operations and observed account/auth UI. No physical storage confirmed. |
| D2 | Products and their brand/category/image references and catalogue attributes. | **[Inferred]** from ProductResponse nesting and product/brand/category operations plus observed catalogue. |
| D3 | Cart identity and cart item/product/quantity associations. | **[Inferred]** from cart operations; `CartResponse` is sparse (only `id`), while add/update requests name `product_id` and `quantity`. Item persistence structure **[verify]**. |
| D4 | Invoice and invoice-line data, including billing, totals/status and product/quantity details. | **[Inferred]** from InvoiceResponse/InvoiceLineResponse and invoice operations. Whether this is the order record is **[verify]**. |
| D5 | User/product favorite associations. | **[Inferred]** from favorite request/response fields and bearer-auth operations; persistence and uniqueness rules **[verify]**. |
| D6 | Contact submission data and message status/reply data. | **[Inferred]** from ContactRequest/ContactResponse and message operations; retention/handling **[verify]**. |

## Conceptual Entity-Relationship Diagram

Keys below are conceptual identifiers. Where a schema explicitly exposes `id`, `user_id`, `product_id`, `cart_id`, or `invoice_id`, those names are copied from the contract as resource properties, not declared database columns or foreign-key constraints. The diagram presents inferred associations as conceptual relationships.

```mermaid
erDiagram
    USER ||--o{ FAVORITE : has
    PRODUCT ||--o{ FAVORITE : is_favorited
    BRAND o|--o{ PRODUCT : "brands [verify participation]"
    CATEGORY o|--o{ PRODUCT : "classifies [verify participation]"
    CATEGORY o|--o{ CATEGORY : parent_of
    CART ||--o{ CART_ITEM : "contains [verify minimum]"
    PRODUCT ||--o{ CART_ITEM : selected_as
    USER o|--o{ INVOICE : associated_with
    INVOICE ||--o{ INVOICE_LINE : "contains [verify minimum]"
    PRODUCT ||--o{ INVOICE_LINE : referenced_by
    CART ||--o{ INVOICE : "invoice request references [verify cardinality]"
    USER o|--o{ MESSAGE : may_submit
```

Cardinality notation: `||` exactly one; `o|` zero or one; `o{` zero or many; `|{` one or many. The `[verify ...]` labels mark lower bounds or participation that the available contract does not settle; the visible Mermaid cardinalities are provisional conceptual notation, not confirmed empty-record behavior or database constraints. ProductResponse nests one BrandResponse and one CategoryResponse when those properties are present, but does not mark either property required. Their association and participation in stored data remain **[Inferred]** / **[verify]**. User-to-Invoice optionality reflects the guest invoice contract, but whether guest invoices have no user association is **[verify]**. A category’s optional parent and multiple children follow `parent_id` and recursive category response. Cart/Invoice, CartItem, and product associations are **[Inferred]** from `cart_id`, `product_id` and invoice line data; persistence and cardinalities remain **[verify]**. No direct Message-to-User relationship is assumed as guaranteed: authenticated contact response has `user_id`, while guest message association may be absent.

### Entity catalogue

| Entity | Purpose | Conceptual primary key | Important attributes | Evidence status |
|---|---|---|---|---|
| User | Customer/API user identity and profile. | `id` | `first_name`, `last_name`, `email`, `address` (street, house number, city, state, country, postal code), `phone`, `dob`; response also documents provider/enabled/TOTP flags. | **[Contract]** UserRequest/UserResponse; **[Observed]** auth/account UI. Meaning and storage of auth attributes [verify]. |
| Product | Catalogue item, detail and product referenced by favourites/cart/invoice lines. | `id` | `name`, `description`, `price`, `in_stock`, `is_rental`, `co2_rating`, `is_eco_friendly`, brand/category/image response objects. | **[Contract]** ProductResponse; **[Observed]** product listings/details. Associations conceptually inferred. |
| Brand | Product brand. | `id` | `name`, `slug` | **[Contract]** BrandResponse and brand operations; **[Observed]** brand filters. |
| Category | Product category, with optional parent/subcategories. | `id` | `name`, `slug`, `parent_id`, `sub_categories` | **[Contract]** CategoryResponse; **[Observed]** category pages/filters. Parent-child physical relation [verify]. |
| Cart | Shopping-cart resource used by cart operations and invoice request. | `id` | Associated cart items; `cart_id` in InvoiceRequest. | **[Contract]** CartResponse and cart operations. Owner, persistence lifetime and item structure [verify]. |
| CartItem | Conceptual product and quantity membership in a cart. | `id` [verify] | `product_id`, `quantity`; cart association. | **[Inferred]** from add/update API request fields and checkout UI; API CartItemResponse only documents `id`, so exact structure and key [verify]. |
| Favorite | Association recording a user’s favorite product. | `id` | `user_id`, `product_id` | **[Contract]** FavoriteResponse and authenticated favorite operations. Uniqueness/cardinality enforcement [verify]. |
| Invoice | Billing/payment/invoice resource; not assumed equivalent to an order. | `id` | `user_id`, `invoice_number`, `invoice_date`, billing address, subtotal, total, status, status_message, lines. | **[Contract]** InvoiceResponse, InvoiceRequest and invoice operations; **[Observed]** My invoices navigation. Guest ownership/order lifecycle [verify]. |
| InvoiceLine | Product/quantity/price details included in invoice response. | `id` | `invoice_id`, `product_id`, `unit_price`, `discount_percentage`, `discounted_price`, `quantity`. | **[Contract]** InvoiceLineResponse. Whether snapshot values are immutable [verify]. |
| Message | Contact message and its documented status/reply context. | `id` | `name`, `email`, `subject`, `message`, `status`, `created_at`; authenticated response may include `user_id`. | **[Contract]** Contact schemas and `/messages`; **[Observed]** Contact form. Persistence and user linkage [verify]. |

### Relationship catalogue

| Relationship | Cardinality | Supporting evidence | Confidence / verification |
|---|---|---|---|
| User has Favorite | User 1 to Favorite 0..many; each Favorite 1 User | FavoriteResponse includes `user_id`; operation requires `apiAuth`. | **[Contract]** association fields; conceptual relationship. FK and minimum counts **[verify]**. |
| Product is referenced by Favorite | Product 1 to Favorite 0..many; each Favorite 1 Product | FavoriteRequest/Response include `product_id`. | **[Contract]** association field. Referential enforcement **[verify]**. |
| Brand brands Product | Brand 0..many Products; each Product 0..1 Brand in the provisional diagram. | ProductResponse has a `brand` property referencing BrandResponse; the property is not in a `required` list. | **[Contract]** supports a response association, not mandatory participation or a stored FK. Actual cardinality and persistence **[verify]**. |
| Category classifies Product | Category 0..many Products; each Product 0..1 Category in the provisional diagram. | ProductResponse has a `category` property referencing CategoryResponse; the property is not in a `required` list. | **[Contract]** supports a response association, not mandatory participation or a stored FK. Actual cardinality and persistence **[verify]**. |
| Category parent_of Category | Parent 0..1 to child 0..many | CategoryResponse exposes nullable `parent_id` and recursive `sub_categories`. | **[Contract]** shape supports hierarchy; exact rules/cycles **[verify]**. |
| Cart contains CartItem | Cart to CartItem 0..many (provisional diagram notation; minimum **[verify]**); each CartItem conceptually belongs to one Cart **[verify persistence]**. | Cart API addresses operations by cart ID and accepts product/quantity; checkout UI screenshot shows a populated cart. | **[Inferred]** association. Neither the contract nor screenshot establishes whether an empty cart can or cannot exist. CartItem schema is incomplete. |
| Product selected_as CartItem | Product 1 to CartItem 0..many; each CartItem 1 Product | Add/update cart request includes `product_id`. | **[Contract]** request field; conceptual association, persistence **[verify]**. |
| User associated_with Invoice | User 0..1 to Invoice 0..many; Invoice 0..1 User | InvoiceResponse has `user_id`; guest invoice endpoint and guest fields exist. | **[Contract]** fields; whether user_id is nullable/omitted for guest invoice **[verify]**. |
| Invoice contains InvoiceLine | Invoice to InvoiceLine 0..many (provisional diagram notation; minimum **[verify]**); each InvoiceLine conceptually belongs to one Invoice **[verify persistence]**. | InvoiceResponse contains `invoicelines`; InvoiceLineResponse has `invoice_id`. | **[Contract]** response composition/identifier; it does not establish a minimum line count or database FK. |
| Cart referenced_by Invoice | Cart and Invoice are conceptually associated through `InvoiceRequest.cart_id`; both cardinality and persisted association **[verify]**. | `InvoiceRequest` requires `cart_id`; `storeInvoice` and `storeGuestInvoice` use the request schema. | **[Contract]** supports a request-time identifier association only; it does not prove a physical FK, one-to-one relationship, or invoice lifecycle. |
| Product referenced_by InvoiceLine | Product 1 to InvoiceLine 0..many; each line 1 Product | InvoiceLineResponse has `product_id` and nested ProductResponse. | **[Contract]**. Snapshot vs live product reference [verify]. |
| User may_submit Message | User 0..1 to Message 0..many; message may have no User | Authenticated ContactResponse includes `user_id`; guest ContactRequest supports name/email. | **[Contract]** differentiated shapes; actual persistence/linkage **[verify]**. |

## Data-flow and requirement traceability

| DFD process | Related data store/entity | SRS requirements | Supporting evidence |
|---|---|---|---|
| P1 | D1 / User | FR-AUTH-001–029, FR-AUTH-031–034; API-001, API-002, API-016 | Auth UI inventory; UserRequest/UserResponse and registration/login/logout operations in OpenAPI. Current-user/profile retrieval is assigned to P5. Token/browser relationship [verify]. |
| P2 | D2 / Product, Brand, Category | FR-CAT-001–022; API-004–005 | Catalogue UI inventory and product list/search contract. |
| P3 | D2, D5 / Product, Favorite | FR-PROD-001–019; FR-ACCOUNT-004; API-006–007, API-013 | Product details and favorites navigation observed; product detail/spec and favorite contract. UI/API mapping [verify]. |
| P4 | D3, D4 / Cart, CartItem, Invoice, InvoiceLine | FR-CHECK-001–035; API-008–012, API-015 | Checkout screenshots/inventory and cart/invoice contract. Successful purchase remains unresolved in SRS. |
| P5 | D1, D4 / User, Invoice | FR-AUTH-030, FR-ACCOUNT-001–007; API-003, API-014 | Account navigation observed; `GET /users/me` and invoice contract. Account page request mapping [verify]. |
| P6 | D6 / Message | FR-CONTACT-001–011; API-017 | Contact UI inventory and POST `/messages` contract. UI-to-operation connection [verify]. |

The SRS API requirements describe contract operations only; they do not establish frontend call paths. API operations not mapped to these six SRS processes are not implied by the table.

## Data-focused QA test ideas

These are test ideas, not confirmed executable tests. Observed form validation can be checked against UI evidence; API behavior must be checked against the contract and a permitted target. Cases involving persistence, isolation, or lifecycle need controlled project-owned accounts/data and confirmation of expected behavior first.

| ID | Title | Scenario and expected result | Related SRS IDs | Entity/store | Evidence status / assumptions |
|---|---|---|---|---|---|
| DATA-TI-001 | Registration required fields | Submit registration with required values missing; each recorded required-field message appears and no successful account is asserted. | FR-AUTH-009–020; API-001 | User / D1 | **[Observed]** empty-form messages; successful creation and API validation [verify]. |
| DATA-TI-002 | Registration boundary values | Try email max documented length and one beyond, name length limits, and password at/below contract minimum; expect contract-defined acceptance/rejection. | FR-AUTH-028; API-001 | User / D1 | **[Contract]** lengths/minimum; UI password mismatch is a known SRS open question; live boundary behavior [verify]. |
| DATA-TI-003 | Duplicate registration identity | Submit a second registration with the same email; expect documented/confirmed duplicate handling and no unintended second identity. | FR-AUTH-008–024; API-001 | User / D1 | Duplicate behavior is not established in the cited SRS subset; expected result [verify]. |
| DATA-TI-004 | Product and category identifier references | Request a product with a valid and an unknown ID, and a category/product relationship in returned data; expect valid resource shape and documented not-found response for unknown IDs. | FR-CAT-013, FR-PROD-001–007; API-006 | Product, Category / D2 | **[Contract]** response fields/statuses; exact relationship rules [verify]. |
| DATA-TI-005 | Cart quantity boundaries | Add/update a cart item with positive, zero, negative, and large quantity values; expect acceptance/rejection consistent with confirmed rules and a consistent cart result. | FR-CHECK-003–006; API-009, API-011 | Cart, CartItem / D3 | Request requires integer quantity; allowed bounds and UI/API mapping [verify]. |
| DATA-TI-006 | Cart total consistency | Add multiple known products/quantities and compare line extensions and total after update/remove; values should reconcile with confirmed price/discount rules. | FR-CHECK-003–006, FR-CHECK-015; API-009–012 | Cart, CartItem / D3 | **[Observed]** cart rows/totals; total formula and persistence [verify]. |
| DATA-TI-007 | Cart ownership and user isolation | With two approved accounts, attempt to retrieve or alter each other’s cart using controlled IDs; expect access boundaries confirmed by API owner, without cross-user data disclosure. | FR-CHECK-001–006; API-010–012 | Cart / D3 | Contract has incomplete security declarations on some cart operations; authorization outcome [verify]. |
| DATA-TI-008 | Favorite duplicate and ownership | Add the same product to favorites twice and attempt access/removal as another approved user; expect confirmed duplicate and isolation rules. | FR-PROD-015, FR-ACCOUNT-004; API-013 | Favorite / D5 | Contract lists `409` and bearer security; exact duplicate/ownership behavior [verify]. |
| DATA-TI-009 | Invoice/cart consistency | Submit an invoice request for an eligible cart and compare invoice lines, quantities, billing data, subtotal and total with the checkout snapshot. | FR-CHECK-015, FR-CHECK-024, FR-CHECK-033; API-015 | Invoice, InvoiceLine, Cart / D3-D4 | Contract defines request/response fields but successful purchase lifecycle and totals rules remain [verify]. |
| DATA-TI-010 | Guest invoice data | Submit guest invoice data with complete and missing guest identity fields; expect contract-appropriate response and clear guest/user association in returned invoice. | FR-CHECK-015, FR-CHECK-024; API-015 | Invoice / D4 | `guest_*` fields are documented, but their requiredness/guest ownership behavior needs confirmation. |
| DATA-TI-011 | Invoice and invoice-line consistency | Retrieve an invoice and compare each line’s `invoice_id`, product, quantity and price values against its parent invoice and approved checkout data. | FR-ACCOUNT-006; API-014, API-015 | Invoice, InvoiceLine / D4 | **[Contract]** response shapes; immutability and calculation rules [verify]. |
| DATA-TI-012 | Unauthorized customer data access | Call protected favorite, invoice and current-user operations without a token and with another approved user’s token; expect only the access boundary explicitly confirmed by contract/runtime. | FR-ACCOUNT-004, FR-ACCOUNT-006; API-013, API-014 | User, Favorite, Invoice / D1,D4,D5 | Bearer declarations documented on selected operations; actual data isolation [verify]. |
| DATA-TI-013 | Contact missing/invalid data | Submit missing subject/message and invalid/overlong email/message values; expect the contract/UI validation behavior confirmed for each path. | FR-CONTACT-001–011; API-017 | Message / D6 | UI required-field errors captured; API schema requires subject/message and has length hints; UI/API linkage and validation result [verify]. |
| DATA-TI-014 | Contact persistence and cleanup | Submit a uniquely identifiable test message, check authorized retrieval/status handling, then follow owner-approved cleanup; expect only the documented retention behavior. | FR-CONTACT-008–011; API-017 | Message / D6 | Persistence, retrieval permissions, retention and cleanup are not established; do not use personal data. |

## Risks and open questions

| Open question | QA impact | Evidence needed |
|---|---|---|
| Actual database technology, schema, constraints and migration version **[verify]** | Prevents claims about physical keys, nullability, indexes, cascades, uniqueness and storage-level integrity. | Approved target environment/schema or developer-confirmed schema documentation. Official platform architecture does not prove deployed schema. |
| Guest cart persistence and cart-to-customer association **[verify]** | Affects session continuity, cart ownership, checkout recovery and isolation tests. | Normal UI/API observation with controlled guest and customer sessions; API owner clarification. |
| Cart line schema, quantity bounds and total/discount calculation **[verify]** | Affects boundary, consistency and invoice reconciliation assertions. | Complete response contract or approved business rules plus observed normal-app results. |
| Invoice/order/payment lifecycle **[verify]** | SRS does not establish successful purchase, payment settlement, order creation, invoice status transitions or whether an order is distinct from invoice. | Normal application walkthrough and API owner specification; no provider assumption. |
| Guest invoice user association **[verify]** | Affects account isolation, invoice retrieval and guest-to-customer migration behavior. | Invoice response from controlled guest and authenticated flows and schema clarification. |
| Favorites persistence and uniqueness **[verify]** | Affects duplicate tests, cross-session persistence and user isolation. | Normal UI/API checks and confirmed duplicate/ownership rules. |
| Contact message persistence, handling, user association and cleanup **[verify]** | Affects submission confirmation, authorization, retention, privacy and safe test cleanup. | Confirmed normal-app submission result, message API behavior and data lifecycle guidance. |
| Actual UI-to-API integration paths **[verify]** | Prevents deriving UI end-to-end tests from merely related contract operations. | Browser network evidence or owner/developer confirmation for each flow. |
| OAuth, TOTP, payment-provider, email and Sprint 5 chat integrations **[verify]** | Official Sprint 5 lists some features absent from current contract/inventory; adding these to DFD would overstate verified behavior. | Target deployment observation and matching current API/integration documentation. |
| Exact authorization boundaries for API consumer/admin and customer data **[verify]** | Affects data exposure/isolation test oracles; a `401` response alone does not define a security requirement. | Operation security clarification and controlled runtime checks for permitted roles. |

## Validation notes

- Level-0 DFD: one Toolshop process and documented/observed external actors; no unsupported external provider.
- Level-1 DFD: six processes (P1–P6) and six logical stores (D1–D6); all entity/store flows go through processes.
- Conceptual ER diagram: ten entities; every entity has a conceptual primary key, and twelve relationships have explicit or `[verify]` cardinality notation.
- Data-focused QA ideas: fourteen (DATA-TI-001–014).
- SRS references use existing FR-AUTH, FR-CAT, FR-PROD, FR-CHECK, FR-ACCOUNT, FR-CONTACT and API-001–017 identifiers. API ranges were checked against `docs/01-srs.md`; the matrix intentionally uses covered identifiers only.
- Mermaid syntax and Markdown were reviewed by inspection; no Mermaid renderer was available/used. No application behavior or test execution was claimed.
