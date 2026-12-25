Feature: Cart and checkout acceptance criteria
  Cart, guest sign-in, billing, and payment UI states from SRS v1.2.
  @FR-CHECK-001 @P1
  Scenario: The Cart page shall be available at `/checkout` and show the four checkout step labels `1 CART`, `2 SIGN IN`, `3 BILLING ADDRESS`, and `4 PAYMENT`
    Given the recorded Cart page at `/checkout` is open
    When the customer views the Cart page
    Then All four exact step labels are visible.
  @FR-CHECK-002 @P1
  Scenario: The Cart table shall display the column headers `Item`, `Quantity`, `Price`, and `Total`
    Given the recorded Cart page at `/checkout` is open
    When the customer views the Cart page
    Then All four exact table headers are visible.
  @FR-CHECK-003 @P1
  Scenario: The recorded cart row is a test data snapshot showing `Combination Pliers`, quantity `1`, price `$14.15`, and total `$14.15`; these values are not universal cart rules
    Given the recorded cart-row snapshot or an approved fixture reproducing it is displayed
    When the customer views the Cart page
    Then The row shows `Combination Pliers`, quantity `1`, price `$14.15`, and total `$14.15` in the recorded snapshot.
  @FR-CHECK-004 @P1
  Scenario: The recorded cart summary is a test data snapshot showing `Total` and `$14.15`; the amount is not a universal cart rule
    Given the recorded cart-summary snapshot or an approved fixture reproducing it is displayed
    When the customer views the Cart page
    Then The recorded summary displays `Total` and `$14.15`.
  @FR-CHECK-005 @P1
  Scenario: The recorded cart row shall expose a Quantity input
    Given the recorded Cart page at `/checkout` is open
    When the customer views the Cart page
    Then A Quantity input is visible. This checks control presence only.
  @FR-CHECK-006 @P1
  Scenario: The recorded cart row shall expose a red Remove item (`x`) button that removes the item with visible feedback
    Given a project-owned test cart with the recorded item row is displayed; ownership and cleanup must be approved before any state change
    When the customer activates the red Remove item (`x`) button
    Then The cart item is removed, the cart icon beside the signed-in username disappears, and `Product Deleted` is displayed.
  @FR-CHECK-007 @P2
  Scenario: The Cart page shall expose a `Continue Shopping` button
    Given the recorded Cart page at `/checkout` is open
    When the customer views the Cart page
    Then A `Continue Shopping` button is visible. This checks control presence only.
  @FR-CHECK-008 @P1
  Scenario: The Cart page shall expose a `Proceed to checkout` button
    Given the recorded Cart page at `/checkout` is open
    When the customer views the Cart page
    Then A `Proceed to checkout` button is visible. This checks control presence only.
  @FR-CHECK-009 @P1
  Scenario: The Sign In checkout step shall expose `Sign in` and `Continue as Guest` tabs
    Given an unauthenticated guest is at checkout
    When the guest opens the Sign In checkout step
    Then Both exact tab labels are visible.
  @FR-CHECK-010 @P1
  Scenario: The Sign in tab shall display required `Email address *` and `Password *` fields
    Given the checkout Sign In step is open with the `Sign in` tab available
    When the customer selects the `Sign in` tab
    Then Both exact field labels, including asterisks, are visible.
  @FR-CHECK-011 @P1
  Scenario: The Sign in tab shall expose a `Login` submit button
    Given the Sign In tab is selected in the checkout step
    When the customer views the selected `Sign in` tab
    Then A `Login` submit button is visible. This checks control presence only.
  @FR-CHECK-012 @P2
  Scenario: The Sign in tab shall provide a `Register your account` link to `/auth/register`
    Given the guest is at the checkout Sign In step with the `Sign in` tab available
    When the customer activates `Register your account`
    Then the browser navigates to `/auth/register`.
  @FR-CHECK-013 @P2
  Scenario: The Sign in tab shall provide a `Forgot your Password?` link to `/auth/forgot-password`
    Given the guest is at the checkout Sign In step with the `Sign in` tab available
    When the customer activates `Forgot your Password?`
    Then the browser navigates to `/auth/forgot-password`.
  @FR-CHECK-014 @P1
  Scenario: The logged-in Sign In step shall display `Hello Jane Doe, you are already logged in. You can proceed to checkout.`
    Given the recorded authenticated customer state is open on the Sign In checkout step
    When the authenticated customer views the Sign In step
    Then The exact banner `Hello Jane Doe, you are already logged in. You can proceed to checkout.` is visible.
  @FR-CHECK-015 @P1
  Scenario: The Continue as Guest tab shall display the heading `Continue as Guest` and helper text `Checkout without creating an account`
    Given the checkout Sign In step is open with the `Continue as Guest` tab available
    When the guest selects the `Continue as Guest` tab
    Then Both exact strings are visible.
  @FR-CHECK-016 @P1
  Scenario: The Continue as Guest tab shall display a required `Email address *` field
    Given the `Continue as Guest` tab is selected in the checkout step
    When the guest views the `Continue as Guest` form
    Then the exact field label `Email address *` is visible.
  @FR-CHECK-017 @P1
  Scenario: Submitting Continue as Guest with Email address empty shall display `Email is required`
    Given the `Continue as Guest` tab is selected with Email address empty
    When the guest submits the empty-email form
    Then The exact text `Email is required` is visible.
  @FR-CHECK-018 @P1
  Scenario: The Continue as Guest tab shall display a required `First name *` field
    Given the `Continue as Guest` tab is selected in the checkout step
    When the guest views the `Continue as Guest` form
    Then the exact field label `First name *` is visible.
  @FR-CHECK-019 @P1
  Scenario: Submitting Continue as Guest with First name empty shall display `First name is required`
    Given the `Continue as Guest` tab is selected with First name empty
    When the guest submits the form with First name empty
    Then The exact text `First name is required` is visible.
  @FR-CHECK-020 @P1
  Scenario: The Continue as Guest tab shall display a required `Last name *` field
    Given the `Continue as Guest` tab is selected in the checkout step
    When the guest views the `Continue as Guest` form
    Then the exact field label `Last name *` is visible.
  @FR-CHECK-021 @P1
  Scenario: Submitting Continue as Guest with Last name empty shall display `Last name is required`
    Given the `Continue as Guest` tab is selected with Last name empty
    When the guest submits the form with Last name empty
    Then The exact text `Last name is required` is visible.
  @FR-CHECK-022 @P1
  Scenario: The Sign In step shall expose a `Continue as Guest` submit button that appears disabled when the guest form is invalid
    Given the `Continue as Guest` form is in its recorded invalid empty state
    When the guest views the invalid `Continue as Guest` form
    Then The `Continue as Guest` button is visible and disabled in the recorded invalid empty state.
  @FR-CHECK-023 @P1
  Scenario: The Billing Address step shall display the heading `Billing Address`
    Given the recorded Billing Address checkout step is open
    When the customer views the Billing Address step
    Then the exact heading `Billing Address` is visible.
  @FR-CHECK-024 @P1
  Scenario: The Billing Address step shall display a required Country field with the placeholder `Your country *`
    Given the recorded Billing Address checkout step is open
    When the customer views the Billing Address step
    Then the `Country` field and exact placeholder `Your country *` are visible.
  @FR-CHECK-025 @P1
  Scenario: The Billing Address step shall display a required Postal code field with the placeholder `Your Postcode *`
    Given the recorded Billing Address checkout step is open
    When the customer views the Billing Address step
    Then the `Postal code` field and exact placeholder `Your Postcode *` are visible.
  @FR-CHECK-026 @P1
  Scenario: The Billing Address step shall display a required House number field with the placeholder `e.g. 42 *`
    Given the recorded Billing Address checkout step is open
    When the customer views the Billing Address step
    Then the `House number` field and exact placeholder `e.g. 42 *` are visible.
  @FR-CHECK-027 @P1
  Scenario: The Billing Address step shall display a required Street field with the recorded text `Test street 98`
    Given the recorded Billing Address checkout step is open
    When the customer views the Billing Address step
    Then the `Street` field and exact recorded text `Test street 98` are visible.
  @FR-CHECK-028 @P1
  Scenario: The Billing Address step shall display a required City field with the recorded text `Vienna`
    Given the recorded Billing Address checkout step is open
    When the customer views the Billing Address step
    Then the `City` field and exact recorded text `Vienna` are visible.
  @FR-CHECK-029 @P1
  Scenario: The Billing Address step shall display a required State field with the placeholder `State *`
    Given the recorded Billing Address checkout step is open
    When the customer views the Billing Address step
    Then the `State` field and exact placeholder `State *` are visible.
  @FR-CHECK-030 @P2
  Scenario: The Billing Address step shall display `Enter country, postal code and house number. We will fill in the rest automatically.` below the Country field
    Given the recorded Billing Address checkout step is open
    When the customer views the Billing Address helper text
    Then The helper text `Enter country, postal code and house number. We will fill in the rest automatically.` is visible below Country.
  @FR-CHECK-031 @P1
  Scenario: The Billing Address step shall expose a `Proceed to checkout` button that appears disabled when required fields are empty
    Given the Billing Address checkout step is open with all recorded required fields empty
    When the customer views the empty Billing Address form
    Then the `Proceed to checkout` button is visible and appears disabled.
  @FR-CHECK-032 @P1
  Scenario: The Payment step shall display the heading `Payment`
    Given the recorded Payment checkout step is open
    When the customer views the Payment step
    Then the exact heading `Payment` is visible.
  @FR-CHECK-033 @P1
  Scenario: The Payment step shall expose the recorded payment choices, including `Buy Now Pay Later`, and selecting it shall expose monthly installment choices
    Given the recorded Payment checkout step is open and payment processing is not being asserted
    When the customer selects `Buy Now Pay Later` and the recorded three-month installment option
    Then The `Buy Now Pay Later` choice is displayed.
    And Selecting it exposes `3 Monthly Installments`, `6 Monthly Installments`, `9 Monthly Installments`, and `12 Monthly Installments`, with `3 Monthly Installments` selected by default.
    And With the three-month option selected, the UI displays `This option allows you to spread the cost of your purchase over several months.` and shows `Check payment`.
    And Payment processing and successful purchase are not asserted; completeness of all payment choices remains [verify].
  @FR-CHECK-034 @P1
  Scenario: The no-payment-method validation state shall display `Payment method is required.`
    Given the Payment step is open with no payment method selected
    When the customer views the Payment step in that state
    Then the exact text `Payment method is required.` is visible.
  @FR-CHECK-035 @P1
  Scenario: The Payment step shall expose a `Check payment` button that appears disabled when no payment method is selected
    Given the Payment step is open with no payment method selected
    When the customer views the Payment step before selecting a method
    Then The `Check payment` button is visible and disabled when no payment method is selected.