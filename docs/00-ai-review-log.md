# AI Review Log

AI output is a draft. The human owner makes and records every final decision.

## Finding register

| Review ID | Finding ID | Artifact / location | Finding | Severity | Decision (Accepted / Changed / Rejected) | Human reason / action |
|---|---|---|---|---|---|---|
| A1-R1 | A1-F01 | `AGENTS.md` | Confirm the rules match the actual repository and assignment constraints. | To assess | Pending | Human review required. |
| SRS-AUTH-R1 | SRS-AUTH-F01 | `docs/01-srs.md`, Section 3, Authentication | AI-generated Authentication draft contains 34 requirements based on the feature inventory; later requirements incorporate the human owner's password policy and login, Google sign-in, and password recovery clarifications. | Moderate | Changed | Human reviewed the draft, supplied the stated corrections, and expressly approved the Authentication section on 2026-12-24. Password copy/validation mismatches and registration success remain `[verify]` in Section 6 as approved open questions. |
| SRS-CAT-R1 | SRS-CAT-F01 | `docs/01-srs.md`, Section 3, Product catalogue | AI-generated Product Catalogue draft contains 22 requirements based on the feature inventory; outcomes not established by that evidence are recorded as `[verify]` in Section 6. | None | Accepted | Human reviewed and approved Product Catalogue on 2026-12-24. This records document approval, not independent runtime verification. |
| SRS-PROD-R1 | SRS-PROD-F01 | `docs/01-srs.md`, Section 3, Product Details | AI-generated Product Details draft contains 19 requirements based on the Product Information inventory and screenshot; unevidenced action outcomes and the screenshot filename mismatch are recorded in Section 6. | None | Accepted | Human reviewed and approved Product Details on 2026-12-24. This records document approval, not independent runtime verification. |
| SRS-CHECK-R1 | SRS-CHECK-F01 | `docs/01-srs.md`, Section 3, Cart and Checkout | AI-generated Cart and Checkout draft contains 35 requirements based on the feature inventory; unsupported outcomes are recorded as `[verify]` in Section 6. | None | Accepted | Human reviewed and approved Cart and Checkout on 2026-12-24. This records document approval, not independent runtime verification. |
| SRS-ACCOUNT-R1 | SRS-ACCOUNT-F01 | `docs/01-srs.md`, Section 3, Customer Account | AI-generated Customer Account draft contains seven requirements based on the My account landing-page inventory and screenshot; undocumented destination-page behavior is recorded as `[verify]` in Section 6. | None | Changed | Human requested removal of the cart badge count because it varies with cart contents; that snapshot requirement was removed and the remaining IDs were renumbered. Human subsequently confirmed review and approval of the Customer Account section on 2026-12-24. |
| SRS-CONTACT-R1 | SRS-CONTACT-F01 | `docs/01-srs.md`, Section 3, Contact | AI-generated Contact draft contains 11 requirements based on the Contact inventory and screenshots. Attachment restriction enforcement and the valid submission outcome are recorded as `[verify]` in Section 6. | None | Accepted | Human confirmed review and approval of Contact on 2026-12-24. This records document approval, not independent runtime verification. |
| SRS-API-NFR-R1 | SRS-API-NFR-F01 | `docs/01-srs.md`, Sections 4–5 | AI-generated draft contains 16 API contract requirements based on OpenAPI and 11 proposed measurable NFRs; API documentation gaps and all proposed NFR targets are recorded as `[verify]` in Section 6. | Unassessed | Pending | Awaiting human review. No API or NFR approval or runtime conformance claim is made. |

## Review rounds
Use stable IDs such as `SRS-R1`, `DESIGN-R1`, `STRATEGY-R1`, and `TC-R1`. Do not record a finding as accepted until the human has checked it.

## Decision definitions
- **Accepted:** The finding is valid and the recommended change is adopted.
- **Changed:** The finding is valid, but the human adopts a modified solution.
- **Rejected:** The human does not adopt the finding and records a specific reason.

Do not invent findings or claim a review occurred when it did not.
