Feature: API contract acceptance criteria
  Static checked-in OpenAPI contract requirements only; no runtime conformance claim.
  @API-001 @P1
  Scenario: `POST /users/login` shall accept a JSON request with required `email` and `password` fields and document response `200` with `access_token`, `token_type`, and `expires_in`. Related to FR-AUTH-029, FR-AUTH-031
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `POST /users/login` is inspected against API-001
    Then the OpenAPI operation declares `email` and `password` as required JSON request fields and documents a `200` response schema with `access_token`, `token_type`, and `expires_in`.
  @API-002 @P1
  Scenario: `POST /users/register` shall accept a JSON request requiring `first_name`, `last_name`, `email`, and `password`, and document response `201` with a `UserResponse` body. Related to FR-AUTH-008
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `POST /users/register` is inspected against API-002
    Then the OpenAPI request schema requires `first_name`, `last_name`, `email`, and `password`, and the `201` response references `UserResponse`.
  @API-003 @P1
  Scenario: `GET /users/me` shall require the `apiAuth` bearer security scheme and document `200` with a `UserResponse` body and `401` status. Related to FR-AUTH-030 and FR-ACCOUNT-001
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `GET /users/me` is inspected against API-003
    Then the operation declares `apiAuth` security, its `200` response references `UserResponse`, and `401` is listed.
    And this requirement does not assert a `401` response body.
  @API-004 @P1
  Scenario: `GET /products` shall document optional query parameters `by_brand`, `by_category`, `is_rental`, `between`, `sort`, and `page`, and a `200` paginated response with `current_page`, `data`, `from`, `last_page`, `per_page`, `to`, and `total`. Related to FR-CAT-004, FR-CAT-007, and FR-CAT-010
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `GET /products` is inspected against API-004
    Then the operation documents optional query parameters `by_brand`, `by_category`, `is_rental`, `between`, `sort`, and `page`, and a `200` paginated response with `current_page`, `data`, `from`, `last_page`, `per_page`, `to`, and `total`.
  @API-005 @P1
  Scenario: `GET /products/search` shall document required query parameter `q`, optional query parameter `page`, and a `200` paginated response. Related to FR-CAT-001
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `GET /products/search` is inspected against API-005
    Then the operation documents required string query parameter `q`, optional integer query parameter `page`, and a `200` paginated product response.
  @API-006 @P1
  Scenario: `GET /products/{productId}` shall document required path parameter `productId` and a `200` `ProductResponse` containing the documented product properties. Related to FR-PROD-001, FR-PROD-004, FR-PROD-006, and FR-PROD-007
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `GET /products/{productId}` is inspected against API-006
    Then the operation documents required string path parameter `productId` and a `200` `ProductResponse` containing `id`, `name`, `description`, `price`, `in_stock`, `brand`, `category`, and `product_image`.
  @API-007 @P2
  Scenario: `GET /products/{productId}/specs` shall document required path parameter `productId` and a `200` array of product specification objects. Related to FR-PROD-009
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `GET /products/{productId}/specs` is inspected against API-007
    Then the operation documents required string path parameter `productId` and a `200` array of `ProductSpecResponse` items with `id`, `product_id`, `spec_name`, `spec_value`, and nullable `spec_unit`.
  @API-008 @P1
  Scenario: `POST /carts` shall document response `201` with a string `id` property
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `POST /carts` is inspected against API-008
    Then the operation documents a `201` response with a JSON schema containing string property `id`.
    And no UI cart-creation outcome is inferred.
  @API-009 @P1
  Scenario: `POST /carts/{id}` shall require path parameter `id` and JSON body fields `product_id` and `quantity`, and document response `200` with string property `result`. Related to FR-PROD-014 and FR-CHECK-003
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `POST /carts/{id}` is inspected against API-009
    Then the operation documents required string path parameter `id`, required JSON body fields `product_id` (string) and `quantity` (integer), and a `200` response with string property `result`.
  @API-010 @P1
  Scenario: `GET /carts/{cartId}` shall document required path parameter `cartId` and response `200` with a string `id` property
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `GET /carts/{cartId}` is inspected against API-010
    Then the operation documents required string path parameter `cartId` and a `200` response with string property `id`.
    And no other cart response properties or UI response structure are asserted.
  @API-011 @P1
  Scenario: `PUT /carts/{cartId}/product/quantity` shall require path parameter `cartId` and JSON body fields `product_id` and `quantity`. Related to FR-CHECK-005
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `PUT /carts/{cartId}/product/quantity` is inspected against API-011
    Then the operation documents required string path parameter `cartId` and required JSON body fields `product_id` (string) and `quantity` (integer).
  @API-012 @P1
  Scenario: `DELETE /carts/{cartId}/product/{productId}` shall document required string path parameters `cartId` and `productId` and response `204`. Related to FR-CHECK-006
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `DELETE /carts/{cartId}/product/{productId}` is inspected against API-012
    Then the operation documents required string path parameters `cartId` and `productId` and lists response `204`.
  @API-013 @P2
  Scenario: `POST /favorites` shall require `apiAuth` bearer security and document a JSON request property `product_id`, response `200` properties `product_id`, `user_id`, and `id`, and `401` status. Related to FR-PROD-015 and FR-ACCOUNT-004
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `POST /favorites` is inspected against API-013
    Then the operation declares `apiAuth`, the request schema contains string property `product_id`, the `200` response schema contains string properties `product_id`, `user_id`, and `id`, and `401` is listed.
    And this requirement does not assert a `401` response body.
  @API-014 @P2
  Scenario: `GET /invoices` shall require `apiAuth`, document optional integer query parameter `page`, and document `200` as a paginated invoice response and `401` status. Related to FR-ACCOUNT-006
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `GET /invoices` is inspected against API-014
    Then the operation declares `apiAuth`, documents optional integer query parameter `page`, documents a paginated `200` response with `current_page`, `data`, `last_page`, and `total`, and lists `401`.
    And this requirement does not assert a `401` response body.
  @API-015 @P1
  Scenario: `POST /invoices/guest` shall document request fields `billing_street`, `billing_city`, `billing_state`, `billing_country`, `billing_postal_code`, `payment_method`, `payment_details`, `cart_id`, `guest_email`, `guest_first_name`, and `guest_last_name`, and response `200` as `InvoiceResponse`. Related to FR-CHECK-015, FR-CHECK-024, and FR-CHECK-033
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `POST /invoices/guest` is inspected against API-015
    Then the operation documents the eight required `InvoiceRequest` fields and the three guest fields, the documented `payment_method` enum, and a `200` `InvoiceResponse`.
  @API-016 @P2
  Scenario: `GET /users/logout` shall require `apiAuth` bearer security and document response `200` with string property `message`, example `Successfully logged out`, and `401` status
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `GET /users/logout` is inspected against API-016
    Then the operation declares `apiAuth`, its `200` response schema includes string property `message` with example `Successfully logged out`, and `401` is listed.
    And this requirement does not assert a `401` response body.
  @API-017 @P2
  Scenario: `POST /messages` shall document a required JSON request body referencing `ContactRequest` and a `200` response with boolean property `success`
    Given the checked-in `docs/evidence/openapi.json` is the contract under review
    When the OpenAPI declaration for `POST /messages` is inspected against API-017
    Then the operation documents a required JSON request body referencing `ContactRequest`, a `200` response with boolean property `success`, and `404` and `405`.
    And no live API response or UI-to-API mapping is inferred