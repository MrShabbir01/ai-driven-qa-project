# B5-D2 Phase 2 — Live API Test-Data Lifecycle Assessment

**Assessment:** BLOCK live lifecycle implementation and execution
**Scope:** Read-only review of the checked-in API contract, ADR-0002, current API client/fixtures/tests, and traceability. No live requests or application data changes were made.

## Executive conclusion

The repository documents several create and delete operations, but it does not establish a safe, independently verifiable lifecycle for any candidate resource. No candidate currently satisfies the ADR-0002 prerequisites for project-owned data, owner-scoped authorization, safe cleanup, and reconciliation of uncertain outcomes. In particular, neither cart deletion operation is approved for cleanup.

Keep Phase 1's local registry as-is. Do not add live lifecycle operations or tests until the API owner and human owner provide the evidence in [Section E](#e-evidence-required-before-live-lifecycle-tests-can-be-approved), and then approve the exact operations and environment.

## Evidence classification and scope

- **Documented contract facts:** The checked-in `docs/evidence/openapi.json` declares the paths, operation-level `apiAuth` requirements, request/response schemas, and listed statuses described below. The OpenAPI root has no global security declaration. Missing operation-level security is not evidence that a deployed operation is public.
- **Repository implementation facts:** `src/api/toolshop-api-client.js` currently wraps customer login, current-user and product reads, cart creation, cart-item addition, and cart retrieval. It has no deletion methods. `src/fixtures/api-test.js` exposes a request-context-backed `apiClient` fixture and a separate local `dataLifecycle` fixture. `src/api/test-data-lifecycle.js` tracks test-instance registrations, explicitly marks `serverOwnership: 'unverified'`, and performs no network operation or cleanup.
- **Test facts:** `tests/api/authentication-api.spec.js` contains local OpenAPI assertions and runtime login/current-user tests; `tests/api/products-api.spec.js` contains local OpenAPI assertions and a runtime product-list read; `tests/api/test-data-lifecycle.spec.js` is local-only. The traceability document labels API requirements as static contract coverage, not runtime lifecycle coverage.
- **Owner-reported runtime evidence:** The project history reports a 4/4 D1 API run covering login, authenticated `GET /users/me`, and `GET /products`. This is not independent evidence of create/delete behavior, ownership, cleanup, or mutation safety. No lifecycle mutation was exercised in that run.
- **Unknowns:** The actual local `.env` target was not inspected. `.env.example` lists `TOOLSHOP_BASE_URL=https://practicesoftwaretesting.com` and `TOOLSHOP_API_BASE_URL=https://api.practicesoftwaretesting.com`; these examples do not establish that the API is an isolated, human-approved test environment. No live request was made for this assessment.
- **Assumptions:** None are used to claim safety. Possible shared-service impact is treated as a risk requiring confirmation, not as an established runtime fact. Authentication is not treated as proof of ownership.

The worktree was already dirty at inspection (`main...origin/main [gone]`, with existing changes to project documentation/configuration and untracked source, tests, and evidence). Those existing changes are not evidence of this assessment's implementation and must be preserved.

## A. Candidate resources and documented operations

| Resource | Create or mutate operations | Cleanup/delete operations | Initial assessment |
|---|---|---|---|
| **Cart and cart items** | `POST /carts` documents 201 and a string `id` property, but `id` is not required. `POST /carts/{id}` adds a required `product_id` and integer `quantity`; `PUT /carts/{cartId}/product/quantity` changes quantity. | `DELETE /carts/{cartId}` and `DELETE /carts/{cartId}/product/{productId}` each document 204. | Weak candidate: no owner information, no required creation ID, no declared `apiAuth` on cart operations, and the cart read schema contains only optional `id`. Cart cleanup is expressly unapproved by ADR-0002. |
| **Favorite** | `POST /favorites` requires `apiAuth`, accepts `product_id`, and documents 200 with `id`, `user_id`, and `product_id` properties. | `DELETE /favorites/{favoriteId}` requires `apiAuth` and documents 204. `GET /favorites` and `GET /favorites/{favoriteId}` are also documented. | Closest candidate for further API-owner investigation, but not safe to use yet. The response schema has no required-property list, and the contract does not state that access/deletion is restricted to the authenticated owner. |
| **User/account** | `POST /users/register` documents 201 with `UserResponse`. | `DELETE /users/{userId}` requires `apiAuth`, documents 204, and says an Admin role is required. `GET /users/{userId}` is documented with `apiAuth`. | Not suitable now. ADR-0002 rejects API-002 as automatic provisioning; registration/resulting account state is unresolved, and an Admin requirement is not an owner-only cleanup guarantee. |
| **Invoice** | `POST /invoices` requires `apiAuth`; `POST /invoices/guest` has no operation security declaration. Both document a 200 invoice response. | No invoice DELETE operation is documented. Authenticated invoice list and specific-invoice reads are documented. | Not a lifecycle candidate: no cleanup operation; invoice/payment effects and reversibility are not established. |
| **Contact message** | `POST /messages` documents a required request and a 200 response with a `success` property; its description says the message is sent by mail. Related endpoints attach a file, reply, or update status. | No message DELETE operation is documented. `GET /messages` is bearer-protected and describes admin/user retrieval scope. | Not a lifecycle candidate: no guaranteed ID in the submission response, no cleanup route, and possible email/notification effects. |
| **Shared catalogue data** | Create/update operations exist for brands, categories, products, and product specifications. | Delete operations exist for brands, categories, products, and product specifications. The brand/category/product deletes require `apiAuth` and describe an Admin role; product-spec deletion requires `apiAuth`. | Not suitable as isolated test data: these are shared catalogue resources, and the contract does not provide a test-only namespace or resource-owner cleanup policy. A bearer/admin requirement does not make deletion of shared data safe. |

Other state-changing operations include password/TOTP changes, message status/reply, invoice updates/status, and payment-related calls. They alter account or business state and do not provide an approved create/use/cleanup lifecycle.

**Contract references:** cart operations `openapi.json:370–671`, `CartResponse` `:4742–4750`; favorites `:1482–1645` and schemas `:5066–5110`; invoices `:1695–1945`; messages `:1108–1240`; user registration/deletion `:4048–4100` and `:4379–4505`; catalogue paths include brands `:23–185`, categories `:762–1015`, and products/specifications `:2500–2890` and later product-spec operations. See also `docs/01-srs.md` API-002 and API-008–API-015, `docs/04-interfaces.md` IF-08–IF-15, and `docs/09-acceptance/traceability.md`.

## B. Ownership and authorization evidence

- `apiAuth` is defined as HTTP bearer authentication with JWT format (`openapi.json:5844–5850`). Operation-level security establishes a documented authentication requirement for that operation; it does not establish resource ownership or owner-level authorization.
- **Cart:** creation, item addition, retrieval, and both deletes have no operation-level security declaration, and the root has no global security declaration. Both delete operations list 401, but ADR-0002 correctly states that this does not define an authorization policy. No cart response contains an owner/account field.
- **Favorite:** create, list, specific read, and delete declare `apiAuth`. The descriptions say a User role is required. `FavoriteResponse` and `FavoriteWithProductResponse` have `id`, `user_id`, and `product_id` properties, but none is required by the schema. No contract statement says the authenticated user can only read/delete their own favorite.
- **User:** registration has no declared operation security. The user DELETE description requires Admin role, not ownership by the caller. ADR-0002 explicitly says API-002 is not approved as automatic provisioning.
- **Invoice/message/catalogue:** auth or role descriptions, where present, do not establish test ownership. The invoice and message schemas/routes do not provide an approved reversible lifecycle.
- **Local test provenance:** registration with Phase 1's `TestDataLifecycle` means only that a handle was recorded in that test's in-memory registry. It does not prove remote existence, association with the project account, or server ownership.

## C. Cleanup verification possibilities

| Resource | Documented read that could follow cleanup | What it can show | Limitation |
|---|---|---|---|
| Whole cart | `GET /carts/{cartId}` documents 200 and 404. | Whether that identifier is returned or not found for that request. | It exposes only `id`; no owner boundary or runtime 404 semantics are established. A 204 cannot prove the intended owned cart was safely deleted. |
| Cart item | `GET /carts/{cartId}`. | No item-level state: the response schema has no item fields. | The documented read cannot independently verify item removal. |
| Favorite | `GET /favorites/{favoriteId}` documents 200/404; `GET /favorites` returns a list. | Could check an ID or collection after deletion if owner scoping and read consistency are confirmed. | ID and `user_id` are optional fields; 404 may mean inaccessible rather than deleted; collection scope is not guaranteed to be only the current user's records. |
| User/account | `GET /users/{userId}` documents 200/404 under `apiAuth`. | Could report that the ID is or is not readable to the caller. | Does not prove that an authorized deletion affected only the project-owned account; deletion is Admin-restricted and provisioning is unresolved. |
| Invoice | Authenticated list and specific-invoice reads. | Can read invoice records if access is authorized. | There is no documented DELETE operation; readback does not make invoice creation safely reversible. |
| Message | `GET /messages` under `apiAuth`. | Could expose messages according to the documented admin/user role description. | No DELETE route or guaranteed ID from POST; no cleanup oracle. |
| Catalogue resource | Resource read/list operations. | May show whether a catalogue identifier is returned. | Shared-resource risk remains even if absence can be observed; no test-owned namespace or safe delete policy is documented. |

No candidate currently has both established test-owned scope and an approved, independently reliable cleanup oracle. A successful DELETE status alone is insufficient.

## D. Risks and unresolved questions

1. **Lost creation response:** the reviewed creation operations do not document an idempotency key or a test-run correlation mechanism. Cart creation may return no required ID and has no documented list-by-owner operation, so a lost response cannot be safely reconciled by ID. Favorite listing could help only if its current-user scope and required response fields are confirmed. A duplicate/conflict response on a retry would not establish whether the original operation succeeded. Invoices/messages may have durable or external effects. ADR-0002 prohibits automatic retries while a non-idempotent outcome is unknown.
2. **Cleanup failure or uncertain DELETE:** a timeout, lost response, 401/403/404/409, or apparent 204 must not trigger an automatic repeat. Stop further mutations; classify the result as blocked/unknown; retain redacted diagnostics and locally tracked provenance; obtain API-owner guidance or use a separately approved reconciliation procedure. Phase 1 cannot safely reconcile server state.
3. **Parallel tests:** per-test registries isolate local bookkeeping only. No independent server-side accounts, carts, favorites, catalogue namespace, or worker allocation are documented. Shared-account favorites may conflict or alter a shared list; carts have no proven owner boundary; catalogue mutations can affect other tests/users. Parallel live mutations are not safe on current evidence.
4. **Environment:** `.env.example` names the normal UI and API hosts but does not identify a sandbox, test tenant, or data-retention policy. The actual local environment and target approval remain `[verify]`. Do not infer that the normal public host is isolated, and do not substitute the separately designated buggy application.
5. **External effects:** invoice/payment and contact-message operations require explicit guarantees about payment sandboxing, email suppression, retention, and cleanup before they could even be considered.
6. **Schema incompleteness:** cart read responses omit items and ownership (`OQ-API-02`). Several response properties are optional, preventing reliable resource correlation from contract alone.

## E. Evidence required before live lifecycle tests can be approved

1. Written API-owner and human-owner confirmation of the exact API URL, test-environment isolation, project-owned identity/data, permitted operations, and assurance that no other user's data can be selected or changed.
2. Endpoint-specific authorization and ownership rules for create, read, and delete—including explicit owner scoping, not merely bearer authentication or an Admin/User role.
3. Guaranteed creation identifiers and owner/account association in responses, or an approved unique test marker/idempotency key and safe read-only reconciliation mechanism for lost responses.
4. A cleanup oracle defining exact delete scope, what 204 means, expected read-after-delete behavior, whether 404 can mean hidden/not authorized, and consistency timing.
5. A documented operation-specific failure procedure for timeouts, lost responses, partial creation, cleanup failure, process termination, and retry prohibition until reconciliation is safe.
6. An isolation strategy for parallel runs: test-specific resources/accounts or explicit serialization, collision/duplicate rules, and handling of concurrent runs.
7. Approved secret handling and project-account lifecycle. For invoices/messages, written test-payment/provider and notification-suppression guarantees, retention policy, and an approved cleanup path.
8. Explicit human approval for the exact operation(s), environment, limits, cleanup plan, and stop conditions after the evidence above is reviewed. ADR-0002 remains controlling; do not weaken it.

## F. Recommended first candidate

**None is sufficiently supported for a controlled live lifecycle test today.** Favorites are the closest candidate for further API-owner investigation because create/read/delete use `apiAuth` and the schemas expose `id` and `user_id`. They are not currently safe: those fields are optional, user-list scoping is not guaranteed, and owner-only deletion is not documented. Carts are weaker: their create ID is optional, response reads omit owner and item state, delete operations have no declared security requirement, and ADR-0002 explicitly withholds cleanup approval.

## G. Implementation recommendation

**BLOCK.** Do not add live resource creation, usage, deletion, cleanup adapters, or lifecycle tests. Preserve the Phase 1 local-only fixture and existing API client behavior. Request the evidence in Section E from the API owner and human owner; only after it is reviewed and approved should a separate, narrowly scoped implementation proposal be prepared.

This assessment does not change SRS/API coverage counts. Existing API-008–API-015 traceability remains static OpenAPI coverage; it does not establish runtime lifecycle behavior.

## Review and activity record

This is an AI-generated evidence assessment awaiting human review. It is not an approval to run lifecycle tests. The repository and application were not mutated; no live state-changing request, test, or cleanup operation was executed for this assessment.
