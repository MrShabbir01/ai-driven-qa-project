# B9 — Defect Summary

**Application:** Toolshop  
**Defect environment:** `https://with-bugs.practicesoftwaretesting.com/`  
**Comparison environment:** `https://practicesoftwaretesting.com/`  
**Browser:** Firefox (user-reported)  
**Operating system:** Ubuntu (version not confirmed)  
**Test date:** 2026-12-27  
**Test approach:** Manual exploratory testing, comparing the buggy build with the original application.

## Status and evidence qualifications

Five defect candidates have been documented from the owner's observations. This report distinguishes observed behavior from formal test execution. The project test-case CSV marks `TC-UI-PROD-019` and `TC-UI-ACCOUNT-003` as **Blocked**; therefore those cases must not be described as formally executed. The observations below were made manually in the buggy application.

Severity values are proposed for owner review; they are not automatically derived from SRS priority. GitHub Issues have not yet been created. Attach the referenced conversation screenshots to the repository evidence folder and to their respective GitHub Issues before submission.

## Defect register

| ID | Title | SRS mapping | Test-case mapping | Proposed severity | Evidence status |
|---|---|---|---|---|---|
| BUG-001 | Grinder category filter returns no products on Power Tools page | FR-CAT-020 | TC-UI-CAT-021 (Ready) | Medium | Buggy screenshot included; original-version result reported by owner |
| BUG-002 | Incorrect error notification shown after successful Add to cart | FR-PROD-014 | TC-UI-PROD-019 (Blocked) | Medium | Popup screenshot supplied in conversation; cart count `1` visible; copy screenshot into evidence folder |
| BUG-003 | Combination Pliers quantity increment button does not increase quantity | FR-PROD-012 | TC-UI-PROD-014 (Ready) | Medium | Screenshot and repeated-click observation supplied in conversation; copy screenshot into evidence folder |
| BUG-004 | Home navigation link opens Contact page | No direct navigation requirement/test case identified | Coverage gap | Medium | Contact destination screenshot included; owner reports original Home link works |
| BUG-005 | Signed-in account menu displays “User Data not found” instead of the recorded username | FR-ACCOUNT-003 | TC-UI-ACCOUNT-003 (Blocked) | Medium | Buggy account screenshot included; owner confirms same account shows username on original version |

## BUG-001 — Grinder category filter returns no products

**Environment:** Buggy Toolshop  
**Page:** Power Tools category  
**Observed URL:** `https://with-bugs.practicesoftwaretesting.com/#/category/power-tools`  
**SRS:** `FR-CAT-020` (P2)  
**Test case:** `TC-UI-CAT-021` (Ready)  
**Proposed severity:** Medium

**Preconditions**
- Open the buggy Toolshop application.
- Navigate to the Power Tools category page.
- Ensure the Filters section is available.

**Steps to reproduce**
1. Open Categories and select Power Tools.
2. Locate the Filters section.
3. Under “By category”, select “Grinder”.
4. Observe the product listing.

**Expected result**
The listing displays products corresponding to the individually selected category filter, as specified by `FR-CAT-020` and `TC-UI-CAT-021`.

**Actual result**
The Grinder checkbox is selected, but the product listing remains empty, according to the owner's observation.

**Comparison**
The owner reports that the original application displays Grinder products when the same filter is selected. This comparison has not been independently captured in the supplied evidence files.

**Evidence**
- `evidence/BUG-001-power-tools-grinder.webp` — screenshot of the buggy Power Tools page with Grinder selected (original uploaded filename: `image.webp`).

**Notes**
The screenshot establishes the page, URL and selected filter. The empty listing is based on the owner's accompanying observation. Keep the defect scoped to the individual Grinder filter; combined-filter and empty-result behavior remain outside the confirmed requirement oracle.

## BUG-002 — Incorrect error notification shown after successful Add to cart

**Environment:** Buggy Toolshop  
**Product:** Combination Pliers  
**Observed URL in screenshot:** `https://with-bugs.practicesoftwaretesting.com/#/product/1`  
**SRS:** `FR-PROD-014` (P1)  
**Test case:** `TC-UI-PROD-019` (Blocked)  
**Proposed severity:** Medium

**Preconditions**
- Open the Combination Pliers product page.
- Use the signed-in session observed by the owner.
- Product quantity is set to 1.

**Steps to reproduce**
1. Activate “Add to cart”.
2. Observe the notification.
3. Observe the cart icon/count.
4. Open the cart to confirm whether the product was added (owner reports successful addition).

**Expected result**
The UI displays `Product added to shipping cart` and a cart icon appears beside the signed-in username, as specified by `FR-PROD-014`.

**Actual result**
The UI displays `Oops, something went wrong.` even though the owner reports that the product is successfully added. The supplied screenshot shows the error notification and cart count `1`.

**Evidence**
- `evidence/BUG-002-add-to-cart-false-error.webp` — screenshot supplied in the conversation showing the “Oops, something went wrong.” notification and cart count `1`. The image was visible in chat, but no separately mounted source filename was available when this package was assembled; save/copy the original screenshot under this filename before publishing the issue.

**Notes**
This is a false error notification, not a confirmed failure to add the product. `TC-UI-PROD-019` is marked Blocked in the current CSV; report the manual observation separately and do not claim that the formal test case was executed. The screenshot route `/product/1` differs from the approved recorded product route in the test case; reconcile this route difference before automating the reproduction.

## BUG-003 — Combination Pliers quantity increment button does not increase quantity

**Environment:** Buggy Toolshop  
**Product:** Combination Pliers  
**Observed URL in screenshot:** `https://with-bugs.practicesoftwaretesting.com/#/product/1`  
**SRS:** `FR-PROD-012` (P2)  
**Test case:** `TC-UI-PROD-014` (Ready)  
**Proposed severity:** Medium

**Preconditions**
- Open the Combination Pliers product page.
- Confirm the quantity input initially displays `1`.

**Steps to reproduce**
1. Activate the plus (`+`) quantity button once.
2. Observe the quantity value.
3. Repeat the activation several times and observe whether the value changes.

**Expected result**
The quantity increases from 1 to 2 after one activation, as specified by `FR-PROD-012` and `TC-UI-PROD-014`.

**Actual result**
The owner reports that repeated clicks do not increase the quantity; it remains at 1. The owner confirms the same control increases quantity in the original application.

**Evidence**
- `evidence/Screenshot From 2026-12-27 19-56-53.webp` — Combination Pliers product page showing the quantity control at `1` and the plus button. This is contextual evidence; the repeated failed clicks are based on the owner’s manual verification.
- `evidence/BUG-003-quantity-plus-no-increment.webp` — the separate screenshot with the pointer over the plus button was also supplied in the conversation, but no separately mounted source filename was available when this package was assembled. Save/copy that screenshot under this filename before publishing the issue.

**Notes**
`TC-UI-PROD-017` is not the correct test case for this defect; it covers entering 100 to test the maximum-quantity validation. Use `TC-UI-PROD-014` only. The screenshot route `/product/1` differs from the approved recorded product route; reconcile this route difference before automation.

## BUG-004 — Home navigation link opens Contact page

**Environment:** Buggy Toolshop  
**Control:** Home link in the top navigation bar  
**Observed destination:** `https://with-bugs.practicesoftwaretesting.com/#/contact`  
**SRS/test case:** No direct Home-navigation requirement or test case was identified in the reviewed SRS/test-case mapping.  
**Proposed severity:** Medium

**Preconditions**
- Open the buggy Toolshop application on a page where the top navigation is visible.

**Steps to reproduce**
1. Activate the “Home” link in the top navigation bar.
2. Observe the resulting route and page heading.

**Expected result**
The Home link should navigate to the Home catalogue (`/`), based on the meaning of the navigation control and the original application behavior reported by the owner. This expectation should be recorded as a coverage gap because no dedicated requirement/test case was identified.

**Actual result**
The owner reports that activating Home opens the Contact page. The supplied screenshot shows the Contact page at `#/contact`.

**Comparison**
The owner confirms that the Home link works correctly in the original application.

**Evidence**
- `evidence/Screenshot From 2026-12-27 20-00-19.webp` — buggy application showing the Contact page and `#/contact` route.

**Notes**
The screenshot proves the Contact destination state, but does not itself show the click action. The reproduction step is based on the owner's direct observation. Add a navigation requirement and test case in a separately reviewed SRS/test-case change if the owner decides to close this coverage gap.

## BUG-005 — Signed-in account menu displays “User Data not found”

**Environment:** Buggy Toolshop  
**Page:** My account  
**Observed URL:** `https://with-bugs.practicesoftwaretesting.com/#/account`  
**SRS:** `FR-ACCOUNT-003` (P1)  
**Test case:** `TC-UI-ACCOUNT-003` (Blocked)  
**Proposed severity:** Medium

**Preconditions**
- Sign in using the same registered account on the original and buggy applications.
- Open the My account page in the buggy application.

**Steps to reproduce**
1. Sign in with the test account.
2. Navigate to My account.
3. Observe the username/account menu in the top navigation bar.

**Expected result**
The authenticated account menu displays the recorded username `Jack Howe`, as specified by `FR-ACCOUNT-003` and `TC-UI-ACCOUNT-003`. Confirm that the account used is the recorded Jack Howe test account before treating the exact username as the expected value.

**Actual result**
The buggy application displays `User Data not found` in the account menu.

**Comparison**
The owner confirms that the same registered account displays its username in the original application.

**Evidence**
- `evidence/Screenshot From 2026-12-27 20-03-09.webp` — buggy My account page showing the unexpected `User Data not found` account-menu text.

**Notes**
`TC-UI-ACCOUNT-003` is marked Blocked in the current CSV. The manual observation is documented here, but the formal test case must not be marked executed without resolving its blocked preconditions. Confirm the exact expected username (`Jack Howe`) for the account used.

## Submission checklist

- [ ] Owner reviews and approves the five defect descriptions and proposed severities.
- [ ] Add the missing BUG-002 popup screenshot to `evidence/`.
- [ ] Add the missing BUG-003 plus-button screenshot to `evidence/`.
- [ ] Confirm the exact account username for BUG-005 is `Jack Howe`.
- [ ] Reconcile `/product/1` with the approved Combination Pliers route for BUG-002 and BUG-003.
- [ ] Attach one evidence image or trace to each GitHub Issue.
- [ ] Create five GitHub Issues and replace issue-link placeholders in the repository's `docs/12-defect-summary.md`.
- [ ] Update `docs/00-ai-usage-log.md` with the actual tool/model and owner review decisions.
- [ ] Keep `TC-UI-PROD-019` and `TC-UI-ACCOUNT-003` marked Blocked until their execution preconditions are resolved.
- [ ] Do not claim B9 complete until five reproducible defects have evidence attached and the issue links are recorded.
