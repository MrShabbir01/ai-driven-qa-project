Feature: Customer account acceptance criteria
  Customer account navigation and observed account state from SRS v1.2.
  @FR-ACCOUNT-001 @P1
  Scenario: The My account page shall be available at `/account` and display the heading `My account`
    Given an authenticated customer session is available on Toolshop
    When the authenticated customer opens `/account`
    Then the exact heading `My account` is visible.
  @FR-ACCOUNT-002 @P2
  Scenario: The My account page shall display `Here you can manage your profile, favorites and orders.`
    Given the recorded authenticated My account page at `/account` is open
    When the customer views the My account page
    Then the exact intro text is visible.
  @FR-ACCOUNT-003 @P1
  Scenario: The authenticated account menu shall display the user name `Jack Howe`
    Given the recorded authenticated My account page at `/account` is open
    When the customer views the authenticated account menu
    Then the header displays `Jack Howe`.
  @FR-ACCOUNT-004 @P2
  Scenario: The My account page shall provide a `Favorites` link to `/account/favorites`
    Given the recorded authenticated My account page at `/account` is open
    When the customer activates `Favorites`
    Then the browser navigates to `/account/favorites`. This requirement covers the recorded navigation only.
  @FR-ACCOUNT-005 @P2
  Scenario: The My account page shall provide a `Profile` link to `/account/profile`
    Given the recorded authenticated My account page at `/account` is open
    When the customer activates `Profile`
    Then the browser navigates to `/account/profile`. This requirement covers the recorded navigation only.
  @FR-ACCOUNT-006 @P2
  Scenario: The My account page shall provide an `Invoices` link to `/account/invoices`
    Given the recorded authenticated My account page at `/account` is open
    When the customer activates `Invoices`
    Then the browser navigates to `/account/invoices`. This requirement covers the recorded navigation only.
  @FR-ACCOUNT-007 @P2
  Scenario: The My account page shall provide a `Messages` link to `/account/messages`
    Given the recorded authenticated My account page at `/account` is open
    When the customer activates `Messages`
    Then the browser navigates to `/account/messages`. This requirement covers the recorded navigation only.