# ADR-0002: Test Data Ownership and Authentication Safeguards

## Status
Accepted — 2026-12-25

## Context

Toolshop UI evidence includes guest and authenticated customer states. The SRS and checked-in OpenAPI describe registration, login, bearer-authenticated operations, carts, and checkout-related APIs, but do not establish that the observed UI uses those API operations or that the running service conforms to the contract. The repository has not yet implemented a Toolshop framework or authentication fixture.

Stateful tests can create or alter accounts, carts, favorites, invoices, or other data. Project instructions prohibit using another user's account or modifying/deleting another user's data. They require project-owned accounts and controlled data, protected credentials, and a cleanup explanation before destructive operations. Registration success is unresolved under OQ-AUTH-04. API-002 documents `POST /users/register`, but neither that contract nor existing evidence makes it a reliable account-provisioning path.

The API contract documents both `deleteCart` (`DELETE /carts/{cartId}`) and API-012 `deleteProductFromCart` (`DELETE /carts/{cartId}/product/{productId}`). Each lists `204` and `401`; neither declares an OpenAPI security requirement. A listed `401` does not establish authorization policy, ownership enforcement, or runtime behavior. The safety of either operation for test cleanup is unresolved. This ADR does not approve `deleteCart` for cleanup.

## Decision

Adopt these safeguards for future test-data and authentication work:

1. Use only project-owned accounts and data in a human-approved test environment. Confirm ownership, isolation, permitted actions, and a cleanup plan before state-changing tests.
2. Keep guest and authenticated scenarios separate. Do not silently reuse authenticated state in guest tests or share mutable account state across tests.
3. Protect credentials, access tokens, cookies, and storage state. Keep secrets out of source control, logs, reports, screenshots, and test output; use the project-approved secret mechanism once defined.
4. Design UI and API authentication as separate strategies. Browser login/session behavior and API bearer-token acquisition/usage must each be grounded in their own evidence; do not assume one strategy or state artifact can stand in for the other.
5. Treat state-changing outcomes as potentially unknown when a request times out or its response is lost. Do not automatically retry a potentially non-idempotent mutation until the prior outcome has been determined safely.
6. Treat environment setup failure as an environmental/blocking result, not an application pass or product defect. Report the blocked condition and evidence. Do not continue into mutations or retry them automatically when the outcome may be unknown.
7. Do not use either documented cart-deletion operation for cleanup until ownership, authorization, runtime behavior, and cleanup suitability have been verified and the human approves the operation and cleanup plan.

These safeguards are accepted policy. They do not select a concrete fixture, account-provisioning mechanism, cleanup API, secret store, token lifecycle, or retry implementation.

## Accepted Safeguards and Deferred Choices

| Accepted safeguard | Deferred implementation choice or prerequisite |
|---|---|
| Use project-owned, isolated accounts/data and document cleanup before state changes. | Account/data provisioning, reset and cleanup; environment ownership; test identity availability and lifecycle. |
| Keep guest and authenticated scenarios distinct. | Fixture layout, context reuse, worker/account allocation, and safe parallelism for authenticated tests. |
| Keep credentials and session material secret. | Approved local/CI secret provider and storage-state handling; no project secret/auth fixture exists yet. |
| Ground UI and API authentication in separate evidence. | UI login workflow, browser storage/session lifecycle, API token acquisition, expiration/refresh behavior, and any shared setup. |
| Do not automatically retry an unknown mutation outcome. | Reconciliation/idempotency mechanism and per-operation retry policy; use an approved safe read or human/API-owner guidance to determine prior outcome. |
| Report environment failures as blocked/environmental. | Readiness checks, failure taxonomy, and CI reporting format. |
| No deletion endpoint is approved for cleanup by this ADR. | Authorization, ownership, runtime behavior, deletion scope, cleanup suitability, and human approval for either cart deletion operation. |
| Do not presume API-002 reliably provisions accounts. | Whether registration, seed/admin, or another path is approved; verification of account state and lifecycle. |

## Consequences

### Positive

- Establishes ownership and isolation boundaries before tests mutate customer or cart state.
- Keeps guest and authenticated behavior independently verifiable and avoids accidental session leakage.
- Protects credentials and avoids duplicating a mutation when its first outcome is uncertain.
- Prevents a documented endpoint from being mistaken for an approved cleanup mechanism.
- Preserves evidence gaps for registration, API authorization, environment setup, and cleanup.

### Negative

- Stateful tests remain blocked until project-owned identities, an approved environment, controlled data, and cleanup methods are available.
- Separate UI and API authentication setup may require more implementation and maintenance.
- A lost response can require safe reconciliation or human/API-owner input before execution continues.

### Neutral

- OpenAPI remains the source for documented endpoint paths and response declarations; runtime policy still requires verification.
- API-012 remains traceable to `FR-CHECK-006`; `deleteCart` is documented in OpenAPI but is not directly mapped to a current SRS API requirement.

## Alternatives Considered

### Use API-002 registration as automatic account provisioning

Not adopted. API-002 verifies contract facts for `POST /users/register`, including its documented request and response shape, but does not establish that registration reliably creates an account usable by later tests, how duplicate identities behave, how to isolate or clean accounts, or how registration maps to the UI. OQ-AUTH-04 explicitly leaves successful registration and resulting account state unresolved. An approved project-owned provisioning mechanism is still required.

### Delete the whole cart as routine cleanup

Not adopted. OpenAPI documents `deleteCart` as `DELETE /carts/{cartId}` with a `204` response and also lists `401`, but declares no security requirement. Ownership, authorization, runtime behavior, deletion scope, and cleanup suitability are unresolved. No test may infer that the cart belongs to the caller or that deletion is safe.

### Remove an individual cart item as routine cleanup

Not adopted. API-012 documents `deleteProductFromCart` as `DELETE /carts/{cartId}/product/{productId}` with required string path parameters and a `204` response; it also lists `401` without an OpenAPI security requirement. Runtime authorization, ownership, effects, and safe cleanup use remain [verify]. SRS API-012 is a contract requirement, not approval to issue the mutation in a test environment.

### Share one authentication state for UI and API tests

Not adopted as a default. Evidence does not establish equivalent UI and API login flows, token/session storage, or lifecycle behavior. Each strategy must be verified independently before considering shared setup.

## Risks

| Risk | Likelihood | Impact | Mitigation | Human verification required |
|---|---|---|---|---|
| A test account or resource may not be project-owned or isolated from real-user data. | [verify] | [verify] | Require owner-confirmed identity/data ownership, approved environment, unique controlled data, and cleanup plan before mutations. | Yes — confirm ownership, isolation, and permitted use. |
| API authorization or ownership behavior for cart deletion may differ from assumptions based on response declarations. | [verify] | [verify] | Do not call either deletion operation for cleanup pending API-owner/runtime evidence and explicit approval. | Yes — verify both deletion operations' authorization, ownership, runtime behavior, and cleanup suitability. |
| Registration may fail, create an unusable account, or leave an untracked account. | [verify] | [verify] | Keep API-002 out of automatic provisioning until success, resulting account state, ownership, isolation, and cleanup are established. | Yes — resolve OQ-AUTH-04 and provisioning with project-owned data. |
| An unknown mutation outcome may be repeated and cause duplicate or unintended state changes. | [verify] | [verify] | Do not automatically retry; determine prior outcome using an approved safe method or obtain human/API-owner guidance. | Yes — define operation-specific reconciliation and retry policy before implementation. |
| Environment setup problems may be misreported as product failures or leave a mutation outcome unknown. | [verify] | [verify] | Mark setup failure blocked/environmental, preserve diagnostics without secrets, and stop before further mutations. | Yes — approve readiness and reporting criteria. |
| Credentials or session artifacts may be exposed through automation artifacts. | [verify] | [verify] | Use approved secret handling and exclude sensitive values from output/artifacts. | Yes — confirm secret provider and artifact redaction strategy before implementation. |

## Traceability and Open Questions

- **SRS/API:** API-001 (`POST /users/login`), API-002 (`POST /users/register`), API-003 (`GET /users/me`), API-009 (`POST /carts/{id}`), API-010 (`GET /carts/{cartId}`), API-012 (`DELETE /carts/{cartId}/product/{productId}`), API-013 (favorites), API-014 (invoices), API-016 (logout); related UI requirements include FR-AUTH-008 and FR-CHECK-006. See [SRS Section 4](../01-srs.md) and [interface definitions](../04-interfaces.md).
- **OQ-AUTH-04:** Successful registration behavior and resulting account state remain [verify]. Verify through the normal application with project-owned test data and record the observed result. Do not treat API-002 as a reliable provisioning path until this and the account lifecycle are resolved.
- **Provisioning:** [verify] Determine whether the project has an approved registration, seed, admin, or other account-provisioning route; establish identity ownership, uniqueness, account readiness, and cleanup.
- **Cart deletion:** [verify] Verify with the API owner and in an approved controlled environment whether `deleteCart` and API-012 require authorization, enforce ownership, what they delete, and whether either is approved for cleanup. Their OpenAPI `401` responses do not define an auth requirement.
- **Environment and credentials:** [verify] Confirm approved Toolshop/API environment, readiness criteria, account credentials, secret storage, and artifact handling before implementation.
- **Retry and failure behavior:** [verify] Define safe reconciliation per state-changing operation. A timeout or lost response must not trigger an automatic repeat of a potentially non-idempotent mutation.
- **Authentication:** [verify] Establish browser login/session behavior and API token acquisition/lifecycle separately; do not infer a UI/API mapping from the contract.

## References

- [Project instructions](../../AGENTS.md), [SRS v1.2](../01-srs.md), [architecture](../02-architecture.md), [conceptual data model](../03-data-model.md), [interfaces](../04-interfaces.md), [OpenAPI contract](../evidence/openapi.json), [feature inventory](../evidence/feature-inventory.md), and [Playwright configuration](../../playwright.config.js).
- [ADR-0001 — Retain Playwright Test](0001-framework.md).
- OpenAPI operations: `deleteCart` (`DELETE /carts/{cartId}`), documented `204`, `401`, `404`, `409`, `405`, and `422`; and API-012 `deleteProductFromCart` (`DELETE /carts/{cartId}/product/{productId}`), required string `cartId` and `productId`, documented `204`, `401`, `404`, `409`, `405`, and `422`. Neither operation declares a security requirement in the checked-in contract.
