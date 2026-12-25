# A7 — Live Application Verification and SRS v1.2 Update

You are acting as a senior QA analyst and requirements engineer working on the AI-ASSISTED-TESTING project.

Your task is to consolidate the human-performed A7 live application verification results and update the Software Requirements Specification from v1.1 to v1.2.

The human project owner performed the checks in the normal Toolshop application and saved the screenshots in `docs/evidence/`. The observations below were provided directly by the human and must be treated as the primary record of what was observed.

Do not repeat the live tests or invent additional results. Your job is to inspect the existing evidence, reconcile it with the SRS, and document the results accurately.

## 1. Required source files

Read these files before editing:

- `AGENTS.md`
- `docs/01-srs.md`
- `docs/00-ai-usage-log.md`
- `docs/00-ai-review-log.md`
- `docs/evidence/` and its existing screenshots
- `docs/evidence/feature-inventory.md`
- `docs/evidence/openapi.json`

Also consult the relevant project documents when needed:

- `docs/02-architecture.md`
- `docs/03-data-model.md`
- `docs/04-interfaces.md`

Follow the project rules in `AGENTS.md`.

The current SRS baseline is v1.1. Preserve its existing structure, requirement IDs, priorities, traceability, and previous change history unless an evidence-supported change is necessary.

## 2. A7 verification scope and status

There were 12 selected verification items.

**11 were verified. One remains unverified: OQ-CHECK-03.**

The verified items are:

| Open Question | Verification status                                                                                    |
| ------------- | ------------------------------------------------------------------------------------------------------ |
| OQ-AUTH-01    | Verified observations; document the precise character-class behaviour and evidence limitations         |
| OQ-AUTH-02    | Verified mismatch: actual minimum appears to be eight characters, while the displayed message says six |
| OQ-AUTH-03    | Observed validation-message behaviour; document exact triggers without extending beyond the evidence   |
| OQ-CAT-01     | Verified                                                                                               |
| OQ-CAT-02     | Verified                                                                                               |
| OQ-CAT-04     | Verified                                                                                               |
| OQ-PROD-01    | Verified                                                                                               |
| OQ-PROD-02    | Verified                                                                                               |
| OQ-PROD-03    | Human reports verification; inspect existing screenshots and notes for the exact observed outcome      |
| OQ-CHECK-02   | Verified                                                                                               |
| OQ-CHECK-09   | Verified                                                                                               |
| OQ-CONTACT-01 | Verified                                                                                               |
|               |                                                                                                        |

Note that OQ-AUTH-03 is an additional observed password-validation question associated with the password checks. Do not count it as an additional selected verification item when reporting the 11 completion figure.

## 3. Human-provided observations

Use the following observations exactly. Preserve exact UI messages, spelling, capitalization, and punctuation.

### OQ-AUTH-02 — Password minimum length

The human tested registration password lengths.

Observed:

- A six-character password did not allow registration to proceed.
- The validation message remained: `Password must be minimal 6 characters long.`
- An eight-character password caused the validation message to disappear.
- The human captured screenshots of both states.

Interpretation:

- The observed minimum appears to be eight characters.
- The displayed validation message says six characters.
- Record this as a **possible defect**, because the message conflicts with the observed behaviour and the previously human-confirmed eight-character minimum.
- Do not change the requirement to a six-character minimum.
- Do not describe this as a confirmed implementation defect without a separate defect review.

Evidence filename candidates:

- `OQ-AUTH-02-six-character-password.png`
- `OQ-AUTH-02-eight-character-password.png`

Inspect the actual evidence directory and use the real filenames. Do not rename files without approval.

### OQ-AUTH-01 — Password character classes

The human tested passwords with different character combinations.

Observed:

- A password with eight characters, uppercase, lowercase, and a number, but without a special symbol, displayed:
  `Password can not include invalid characters.`
- A password with uppercase, number, and a special symbol, but without lowercase, displayed:
  `Password can not include invalid characters.`
- The human also reported testing password combinations without the required uppercase, lowercase, special character, or number and observing validation behaviour.

The two specifically identified screenshots are:

- `OQ-AUTH-01-eight-char-uppercase-lowercase-number-no-special.png`
- `OQ-AUTH-01-uppercase-number-special-no-lowercase.png`

Document only the specific combinations supported by the screenshots and human notes.

Do not claim that every possible combination was tested. In particular, do not create a separate confirmed result for a missing-uppercase-only scenario unless supporting evidence exists.

The human considers the observed character-class enforcement to be correct. Record that assessment, but distinguish it from the separate six-versus-eight-character message mismatch.

### OQ-AUTH-03 — Invalid-character validation

The human observed the following message in password validation scenarios:

`Password can not include invalid characters.`

Record the message and the tested conditions that are supported by the screenshots or notes.

Do not invent a complete validation algorithm or claim that all invalid-character combinations were tested.

### OQ-CAT-01 — Product search

Observed:

- Searching with a known product name returns the corresponding matching product.
- Searching with `123`, which has no matching products, displays:
  `0 products found for '123'`
  and
  `There are no products found.`

Evidence filename candidates:

- `OQ-CAT-01-search-known-product-name.png`
- `OQ-CAT-01-search-no-matching-products.png`

Record the matching and no-match behaviours.

### OQ-CAT-02 — Product sorting

Observed:

- Selecting Name A to Z sorts the product listing in ascending alphabetical order.
- Selecting Name Z to A sorts the product listing in descending alphabetical order.

Evidence filename candidates:

- `OQ-CAT-02-sort-name-a-to-z.png`
- `OQ-CAT-02-sort-name-z-to-a.png`

### OQ-CAT-04 — Category and brand filters

Observed:

- Selecting a category filter displays the corresponding category products.
- Selecting a brand filter displays the corresponding brand products.
- Both filters were tested individually and worked as expected.

Evidence filename candidates:

- `OQ-CAT-04-category-filter.png`
- `OQ-CAT-04-brand-filter.png`

Do not claim that combined category-and-brand filtering or empty-result behaviour was verified.

### OQ-PROD-01 — Product quantity behaviour

Product used: Combination Pliers.

Observed:

- The plus control increases the quantity.
- The minus control decreases the quantity.
- Direct quantity input is supported.
- Minimum quantity is 1.
- Maximum quantity is 99.
- A value above 99 triggers:
  `You can order product at most 99 of this item`

Evidence filename candidates:

- `OQ-PROD-01-quantity-increase-with-plus.png`
- `OQ-PROD-01-quantity-direct-input.png`
- `OQ-PROD-01-quantity-maximum-99-validation.png`

Record the observed quantity limits and exact validation message.

Do not infer stock-dependent limits or behaviour that was not tested.

### OQ-PROD-02 — Add to cart outcome

Product used: Combination Pliers.

Observed:

- Clicking `Add to cart` displays a pop-up:
  `Product added to shipping cart`
- A cart icon appears beside the signed-in username.

Evidence filename candidate:

- `OQ-PROD-02-add-to-cart-success-notification.png`

Record the visible confirmation and cart icon.

Do not claim that persistence after refresh or across sessions was verified.

### OQ-PROD-03 — Add to favourites outcome

The human reports that this item was verified.

Inspect the screenshots and any existing notes in `docs/evidence/` to establish the exact observed outcome.

Do not invent a confirmation message, destination, or resulting favourite state.

If the evidence directory does not contain enough information to document the exact result, record that the human reports verification but the detailed observed outcome is not available in the checked-in evidence. Do not silently fabricate details.

### OQ-CHECK-02 — Remove cart item

Observed:

- Removing the item from the cart removes the cart icon beside the signed-in username.
- A pop-up appears with the message:
  `Product Deleted`

Evidence filename candidate:

- `OQ-CHECK-02-remove-cart-item-success.png`

Record both visible effects.

### OQ-CHECK-09 — Buy Now Pay Later label

Observed on the Payment step of checkout:

- The payment method is displayed as `Buy Now Pay Later`.
- Selecting it displays a monthly instalment dropdown.
- The available options are:
  - `3 Monthly Installments`
  - `6 Monthly Installments`
  - `9 Monthly Installments`
  - `12 Monthly Installments`
- The default selected option is `3 Monthly Installments`.
- When the three-month option is selected, the following explanatory message appears:
  `This option allows you to spread the cost of your purchase over several months.`
- A `Check payment` button is displayed.

Evidence filename candidates:

- `OQ-CHECK-09-buy-now-pay-later-installment-options.png`
- `OQ-CHECK-09-buy-now-pay-later-three-monthly-installments.png`

Record the full payment option label and the observed instalment options.

Do not claim that payment processing or successful purchase was verified.

### OQ-CONTACT-01 — Attachment restriction

Observed:

- Uploading a non-text file displays:
  `File should be empty`
- Uploading a `.txt` file is accepted without displaying a validation message.

Evidence filename candidates:

- `OQ-CONTACT-01-non-text-file-rejected.png`
- `OQ-CONTACT-01-text-file-accepted.png`

Record the exact message and acceptance behaviour.

Do not infer that the application has fully validated file size or all possible file extensions.

The destinations and resulting states were not checked.

Requirements:

- Do not write expected or observed destinations.
- Do not invent screenshots.

## 5. Evidence inspection

Inspect `docs/evidence/` before editing.

For each verified item:

1. Locate the corresponding screenshot or screenshots.
2. Confirm the filenames and identify which observation each supports.
3. Use the actual checked-in filename in the SRS evidence reference.
4. Do not create, fabricate, rename, or modify screenshot evidence.
5. If a screenshot is missing, record the limitation honestly.

The screenshots should remain in `docs/evidence/`.

Where practical, include evidence filenames in the relevant requirement's Source column or in a clearly labelled A7 evidence reference table in the SRS.

Create a concise A7 verification summary table in the SRS containing:

- Open Question ID
- Verification status
- Observed result
- Evidence filename(s)
- Assessment: Confirmed, Possible defect, or Inconclusive

Clearly distinguish observed UI behaviour from API contract behaviour.

## 6. Updating the SRS to v1.2

Update `docs/01-srs.md`.

Change the document title to:

`# Toolshop — Software Requirements Specification v1.2`

Add a new Change History entry for version 1.2, dated with the actual task date available in the environment.

Describe the change as A7 live application verification and evidence reconciliation.

Do not remove the v1.0 or v1.1 history entries.

Review the relevant functional requirements and open questions.

For verified behaviour:

- Update acceptance criteria only where the observed behaviour provides sufficient evidence.
- Update the Source column with the relevant screenshot evidence references.
- Preserve existing requirement IDs.
- Preserve priorities unless there is a clear, justified reason to change them.
- Do not add new requirement IDs unnecessarily.

For OQ-AUTH-02:

- Record the observed eight-character minimum behaviour.
- Preserve the exact six-character validation message as observed UI behaviour.
- Clearly identify the message/behaviour mismatch as a possible defect.
- Do not change the previously human-confirmed eight-character minimum to six.
- Keep the distinction between intended requirement and actual UI message clear.

For OQ-AUTH-01 and OQ-AUTH-03:

- Record the observed character-class validation messages and combinations.
- Resolve only what the evidence supports.
- Retain `[verify]` for any untested or insufficiently evidenced rule.

For OQ-CAT-01, OQ-CAT-02, OQ-CAT-04, OQ-PROD-01, OQ-PROD-02, OQ-PROD-03, OQ-CHECK-02, OQ-CHECK-09, and OQ-CONTACT-01:

- Update the relevant open questions and requirement acceptance criteria where evidence supports it.
- Close an open question only when the evidence is sufficient to answer the question as written.
- If only part of an open question was tested, record the partial result and retain the unresolved part as `[verify]`.

Do not treat the successful display of a UI confirmation as proof of backend persistence, API conformance, or successful payment.

## 7. Possible defect versus SRS gap

The project guideline requires differences to be logged as either a possible defect or an SRS gap.

Use these definitions:

- **Possible defect:** The observed application behaviour or message conflicts with an existing requirement or expected behaviour.
- **SRS gap:** The SRS does not yet specify an observed behaviour sufficiently to provide a testable requirement.

At minimum, record:

**Possible defect**

- Password minimum-length message: the UI message says six characters, while the observed registration validation requires eight characters.

Do not create a confirmed defect report or GitHub issue as part of this task.

For other verified observations, determine whether they simply resolve an open question or reveal an SRS gap. Do not label normal behaviour as a defect.

## 8. AI usage log

Update `docs/00-ai-usage-log.md` with an A7 entry.

Follow the existing table format.

Record:

- Task: A7 — Live application verification and SRS v1.2 update.
- Tool: Codex CLI.
- Model: use only the actual model information available in the project/session; do not guess.
- Prompt file: `docs/prompts/A7-verification-and-srs-v1.2-prompt.md`.
- Output: SRS v1.2 and consolidated A7 evidence references.
- Human contribution: live application checks, observations, screenshots, and verification decisions.
- What AI changed: factual summary of actual file changes.
- Time saved: leave blank or mark pending human estimate. Do not invent a time-saving value.

Do not claim Codex performed the live verification. The human performed the checks; Codex is consolidating the evidence and updating documentation.

Do not add a new formal review round to `docs/00-ai-review-log.md` unless the existing project process explicitly requires it. Do not invent review findings or human decisions.

## 9. Save the prompt

Save this prompt in:

`docs/prompts/A7-verification-and-srs-v1.2-prompt.md`

If the prompt file already exists, inspect it first and avoid overwriting unrelated work.

## 10. Validation checklist

Before finishing, verify:

- [ ] SRS title says v1.2.
- [ ] Change history includes v1.2 and preserves earlier entries.
- [ ] All 11 verified items are represented accurately.
- [ ] No unobserved behaviour has been invented.
- [ ] Exact UI messages are preserved.
- [ ] Evidence references point to actual files in `docs/evidence/`.
- [ ] Password six-versus-eight-character discrepancy is recorded as a possible defect.
- [ ] Password character-class findings do not exceed the evidence.
- [ ] OQ-PROD-03 is not given invented details.
- [ ] No successful payment or purchase outcome is claimed.
- [ ] Existing requirement IDs and traceability remain intact.
- [ ] All other unresolved questions remain unresolved unless directly answered by evidence.
- [ ] AI usage log has an accurate A7 entry.
- [ ] No unrelated files have been changed.

Report the files changed and the validation results.

## 11. Strict restrictions

Do not:

- Modify application source code.
- Modify Playwright tests or configuration.
- Modify GitHub Actions workflows.
- Modify the OpenAPI specification.
- Modify architecture, data-model, or interface documents.
- Delete or rename screenshots.
- Invent observations, test results, messages, evidence, or human decisions.
- Claim that API calls or backend persistence were verified unless actual evidence establishes this.
- Commit or push changes.

Only modify:

- `docs/01-srs.md`
- `docs/00-ai-usage-log.md`
- `docs/prompts/A7-verification-and-srs-v1.2-prompt.md`

Stop after updating and validating the documentation. Present a concise summary for human review. Do not commit or push.
