# A7 — Live Application Verification and SRS v1.2 Update

You are a senior QA analyst and requirements engineer for the AI-ASSISTED-TESTING project. Consolidate the human-performed A7 live Toolshop verification and update `docs/01-srs.md` from v1.1 to v1.2. The human performed all live checks; do not repeat them or invent observations.

## Required sources and rules

Read `AGENTS.md`, `docs/01-srs.md`, `docs/00-ai-usage-log.md`, `docs/00-ai-review-log.md`, all existing files/screenshots in `docs/evidence/`, `docs/evidence/feature-inventory.md`, and `docs/evidence/openapi.json`. Consult architecture, data model, or interfaces as needed. Preserve requirement IDs, priorities, traceability, existing structure, and earlier history. UI observations and API contract facts must remain distinct. Do not infer persistence, API calls, or payment success from UI feedback. Do not edit application code, tests/configuration, workflows, OpenAPI, architecture, data model, interface docs, or screenshots. Do not commit or push. Only edit `docs/01-srs.md`, `docs/00-ai-usage-log.md`, and this prompt file.

Inspect real evidence filenames and cite only files that exist. Do not create, rename, or modify screenshots. Treat the human's observations below as primary. Keep unsupported claims marked `[verify]`. Do not add a formal review round or fabricate human decisions. Record possible defects versus SRS gaps appropriately; do not file a confirmed defect.

## Verification status

There were 12 selected items: 11 verified and OQ-CHECK-03 unverified. OQ-AUTH-03 is an additional password observation and does not add to the 11 completion count. Selected questions: OQ-AUTH-01, OQ-AUTH-02, OQ-CAT-01, OQ-CAT-02, OQ-CAT-04, OQ-PROD-01, OQ-PROD-02, OQ-PROD-03, OQ-CHECK-02, OQ-CHECK-09, OQ-CONTACT-01, plus unverified OQ-CHECK-03. OQ-PROD-03 is human-reported verified; inspect evidence/notes and if detail is unavailable say so without inventing the outcome.

## Human-provided observations

- **OQ-AUTH-02:** A six-character password did not allow registration to proceed; `Password must be minimal 6 characters long.` remained. At eight characters the message disappeared. The observed minimum appears to be eight, while the displayed message says six. This is a possible defect, not a confirmed defect. Do not revise the previously human-confirmed eight-character minimum to six. Screenshot candidates: `OQ-AUTH-02-six-character-password.png`, `OQ-AUTH-02-eight-character-password.png`.
- **OQ-AUTH-01:** Eight characters with uppercase, lowercase, and number but no special symbol displayed `Password can not include invalid characters.` Uppercase, number, and special symbol but no lowercase displayed the same message. The human considers character-class enforcement correct. Also reported testing combinations without required uppercase, lowercase, special character, or number, but do not claim every combination was tested and do not assert a missing-uppercase-only result without supporting evidence. Candidates: `OQ-AUTH-01-eight-char-uppercase-lowercase-number-no-special.png`, `OQ-AUTH-01-uppercase-number-special-no-lowercase.png`.
- **OQ-AUTH-03:** Record `Password can not include invalid characters.` and only triggers supported by screenshots/notes. Do not invent a full validation algorithm.
- **OQ-CAT-01:** A known product-name search returns the matching product. Search `123` displays `0 products found for '123'` and `There are no products found.` Candidates: `OQ-CAT-01-search-known-product-name.png`, `OQ-CAT-01-search-no-matching-products.png`.
- **OQ-CAT-02:** `Name A to Z` sorts ascending alphabetically; `Name Z to A` sorts descending. Candidates: `OQ-CAT-02-sort-name-a-to-z.png`, `OQ-CAT-02-sort-name-z-to-a.png`.
- **OQ-CAT-04:** Category and brand filters were tested individually and display corresponding products. Combined behavior and empty results were not tested. Candidates: `OQ-CAT-04-category-filter.png`, `OQ-CAT-04-brand-filter.png`.
- **OQ-PROD-01:** Product Combination Pliers: plus increases, minus decreases, direct quantity input is supported, minimum 1, maximum 99. Above 99 displays `You can order product at most 99 of this item`. Do not infer stock-dependent rules. Candidates: `OQ-PROD-01-quantity-increase-with-plus.png`, `OQ-PROD-01-quantity-direct-input.png`, `OQ-PROD-01-quantity-maximum-99-validation.png`.
- **OQ-PROD-02:** Combination Pliers `Add to cart` displays `Product added to shipping cart`; a cart icon appears beside the signed-in username. Persistence after refresh/across sessions not verified. Candidate: `OQ-PROD-02-add-to-cart-success-notification.png`.
- **OQ-PROD-03:** Human reports verification; use screenshots/notes to identify exact outcome. If absent, state that checked-in evidence lacks details. Do not invent a confirmation, destination, or favorite state.
- **OQ-CHECK-02:** Removing the cart item removes the cart icon beside the signed-in username and displays `Product Deleted`. Candidate: `OQ-CHECK-02-remove-cart-item-success.png`.
- **OQ-CHECK-09:** On Payment, `Buy Now Pay Later` is shown. Selection displays `3 Monthly Installments`, `6 Monthly Installments`, `9 Monthly Installments`, `12 Monthly Installments`; default is `3 Monthly Installments`. With three months selected: `This option allows you to spread the cost of your purchase over several months.` A `Check payment` button is displayed. Do not claim payment/purchase success. Candidates: `OQ-CHECK-09-buy-now-pay-later-installment-options.png`, `OQ-CHECK-09-buy-now-pay-later-three-monthly-installments.png`.
- **OQ-CHECK-03:** Unverified. Do not claim the destinations or resulting states of `Continue Shopping` or `Proceed to checkout`.
- **OQ-CONTACT-01:** A tested non-text file displays `File should be empty`; a tested `.txt` file is accepted without a validation message. Do not infer validation of file size or every extension. Candidates: `OQ-CONTACT-01-non-text-file-rejected.png`, `OQ-CONTACT-01-text-file-accepted.png`.

Destinations and resulting states outside the statements above were not checked. Do not invent evidence.

## SRS update

Set title exactly to `# Toolshop — Software Requirements Specification v1.2`. Add a v1.2 history entry dated with the task date, describing A7 live application verification and evidence reconciliation. Preserve v1.0/v1.1 history. Update relevant existing criteria and source columns only where supported; keep IDs/priorities. Close questions only when answered as written; retain partially tested scope as `[verify]`. Maintain UI/API separation.

Add a concise A7 summary table with Open Question ID, verification status, observed result, actual evidence filenames, and assessment (Confirmed, Possible defect, or Inconclusive). Make the 11-of-12 count explicit and note OQ-AUTH-03 is additional. Record exact supplied messages. OQ-PROD-03 must not gain invented details. OQ-CHECK-09 must not imply payment completion.

At minimum log the password six-versus-eight mismatch as a possible defect: UI message says six while observed registration validation requires eight. Do not create a defect report or issue.

## AI usage log

Add an entry in the existing table format: task `A7 — Live application verification and SRS v1.2 update`; tool Codex CLI/session model only if actually available; prompt `docs/prompts/A7-verification-and-srs-v1.2-prompt.md`; output SRS v1.2 and consolidated A7 evidence references; human contribution was live checks, observations, screenshots, and decisions; describe actual AI file changes; time saved blank or pending. Do not claim AI performed live verification.

## Validation

Check title/history; representation of all 11 verified selected items and unverified OQ-CHECK-03; exact messages; actual evidence paths; possible defect classification; bounded password findings; no invented OQ-PROD-03 details; no payment/purchase success claim; stable IDs/traceability; unresolved items retained; accurate usage entry; and no unrelated changes. Stop after documentation validation and report changed files and results for human review. Do not commit or push.
