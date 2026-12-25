Feature: Authentication acceptance criteria
  Guest authentication and account UI behavior from SRS v1.2.
  @FR-AUTH-001 @P1
  Scenario: The Login page shall be available to a guest at `/auth/login` and display the heading `Login`
    Given a guest without an authenticated session is on Toolshop
    When the guest opens `/auth/login`
    Then The page heading `Login` is visible.
  @FR-AUTH-002 @P1
  Scenario: On Login, submitting an empty Email address field shall display `Email is required`
    Given a guest is on the Login page with the Email address field empty
    When the guest submits the Login form
    Then The exact text `Email is required` is visible.
  @FR-AUTH-003 @P1
  Scenario: On Login, submitting an empty Password field shall display `Password is required`
    Given a guest is on the Login page with the Password field empty
    When the guest submits the Login form
    Then The exact text `Password is required` is visible.
  @FR-AUTH-005 @P2
  Scenario: The Login page shall expose the `Show/Hide Password` icon button beside the Password input
    Given a guest is on the Login page
    When the guest views the Password field and its adjacent control
    Then the `Show/Hide Password` icon button is visible beside the Password input. This criterion checks the observed control only.
  @FR-AUTH-006 @P1
  Scenario: The Login page shall provide a `Register your account` link to `/auth/register`
    Given a guest is on the Login page
    When the guest activates `Register your account`
    Then the browser navigates to `/auth/register`.
  @FR-AUTH-007 @P2
  Scenario: The Login page shall provide a `Forgot your Password?` link to `/auth/forgot-password`
    Given a guest is on the Login page
    When the guest activates `Forgot your Password?`
    Then the browser navigates to `/auth/forgot-password`.
  @FR-AUTH-008 @P1
  Scenario: The Customer registration page shall be available to a guest at `/auth/register` and display the heading `Customer registration`
    Given a guest without an authenticated session is on Toolshop
    When the guest opens `/auth/register`
    Then The page heading `Customer registration` is visible.
  @FR-AUTH-009 @P1
  Scenario: Submitting the registration form with First name empty shall display `First name is required`
    Given a guest is on the Customer registration page with First name empty
    When the guest submits the registration form
    Then The exact text `First name is required` is visible.
  @FR-AUTH-010 @P1
  Scenario: Submitting the registration form with Last name empty shall display `Last name is required`
    Given a guest is on the Customer registration page with Last name empty
    When the guest submits the registration form
    Then The exact text `Last name is required` is visible.
  @FR-AUTH-011 @P1
  Scenario: Submitting the registration form with Date of Birth empty shall display both `Please enter a valid date in YYYY-MM-DD format.` and `Date of Birth is required`
    Given a guest is on the Customer registration page with Date of Birth empty
    When the guest submits the registration form
    Then `Please enter a valid date in YYYY-MM-DD format.` and `Date of Birth is required` are both visible.
  @FR-AUTH-012 @P1
  Scenario: Submitting the registration form without selecting a Country shall display `Country is required`
    Given a guest is on the Customer registration page without a Country selected
    When the guest submits the registration form
    Then The exact text `Country is required` is visible.
  @FR-AUTH-013 @P1
  Scenario: Submitting the registration form with Postal code empty shall display `Postcode is required`
    Given a guest is on the Customer registration page with Postal code empty
    When the guest submits the registration form
    Then The exact text `Postcode is required` is visible.
  @FR-AUTH-014 @P1
  Scenario: Submitting the registration form with House number empty shall display `House number is required`
    Given a guest is on the Customer registration page with House number empty
    When the guest submits the registration form
    Then The exact text `House number is required` is visible.
  @FR-AUTH-015 @P1
  Scenario: Submitting the registration form with Street empty shall display `Street is required`
    Given a guest is on the Customer registration page with Street empty
    When the guest submits the registration form
    Then The exact text `Street is required` is visible.
  @FR-AUTH-016 @P1
  Scenario: Submitting the registration form with City empty shall display `City is required`
    Given a guest is on the Customer registration page with City empty
    When the guest submits the registration form
    Then The exact text `City is required` is visible.
  @FR-AUTH-017 @P1
  Scenario: Submitting the registration form with State empty shall display `State is required`
    Given a guest is on the Customer registration page with State empty
    When the guest submits the registration form
    Then The exact text `State is required` is visible.
  @FR-AUTH-018 @P1
  Scenario: Submitting the registration form with Phone empty shall display `Phone is required.`
    Given a guest is on the Customer registration page with Phone empty
    When the guest submits the registration form
    Then The exact text `Phone is required.` including its final period is visible.
  @FR-AUTH-019 @P1
  Scenario: Submitting the registration form with Email address empty shall display `Email is required`
    Given a guest is on the Customer registration page with Email address empty
    When the guest submits the registration form
    Then The exact text `Email is required` is visible.
  @FR-AUTH-020 @P1
  Scenario: The recorded empty-password registration state shall display `Password is required`, `Password must be minimal 6 characters long.`, and `Password can not include invalid characters.` as observed UI messages; the six-character message does not establish the password policy
    Given a guest is on the Customer registration page with Password empty
    When the guest submits the registration form
    Then `Password is required`, `Password must be minimal 6 characters long.`, and `Password can not include invalid characters.` are visible. This verifies the recorded copy only.
  @FR-AUTH-021 @P2
  Scenario: The registration page shall display the recorded password guidance: `Be at least 8 characters long`, `Contain both uppercase and lowercase letters`, `Include at least one number`, and `Have at least one special symbol (e.g., @, #, $, etc.)`
    Given a guest is on the Customer registration page
    When the guest views the Customer registration form
    Then `Be at least 8 characters long`, `Contain both uppercase and lowercase letters`, `Include at least one number`, and `Have at least one special symbol (e.g., @, #, $, etc.)` are visible as recorded guidance.
    And this UI copy does not resolve the normative password policy in FR-AUTH-028 or OQ-AUTH-01–02.
  @FR-AUTH-022 @P2
  Scenario: The registration page shall display the password strength labels `Weak`, `Moderate`, `Strong`, `Very Strong`, and `Excellent`
    Given a guest is on the Customer registration page
    When the guest views the Customer registration form
    Then the password strength meter displays `Weak`, `Moderate`, `Strong`, `Very Strong`, and `Excellent`.
  @FR-AUTH-023 @P2
  Scenario: The registration page shall expose a `Show/Hide Password` icon button
    Given a guest is on the Customer registration page
    When the guest views the Customer registration form
    Then the `Show/Hide Password` icon button is visible. This criterion checks the observed control only.
  @FR-AUTH-024 @P1
  Scenario: The registration page shall expose a `Register` submit button
    Given a guest is on the Customer registration page
    When the guest views the Customer registration form
    Then A `Register` submit button is visible. This criterion checks the observed control only.
  @FR-AUTH-025 @P2
  Scenario: The Forgot Password page shall be available to a guest at `/auth/forgot-password` and display the heading `Forgot Password`
    Given a guest without an authenticated session is on Toolshop
    When the guest opens `/auth/forgot-password`
    Then The page heading `Forgot Password` is visible.
  @FR-AUTH-026 @P2
  Scenario: Submitting the Forgot Password form with Email address empty shall display `Email is required`
    Given a guest is on the Forgot Password page with Email address empty
    When the guest submits `Set New Password` with Email address empty
    Then The exact text `Email is required` is visible.
  @FR-AUTH-027 @P2
  Scenario: The Forgot Password page shall expose a `Set New Password` submit button
    Given a guest is on the Forgot Password page
    When the guest views the Forgot Password form
    Then A `Set New Password` submit button is visible. This criterion checks the observed control only.
  @FR-AUTH-028 @P1
  Scenario: Registration passwords shall contain at least 8 characters. [verify] The complete required character-class policy remains unresolved
    Given the Customer registration page is open and the recorded six- and eight-character password examples are available
    When the password field is checked with the recorded six- and eight-character examples
    Then A six-character password does not allow registration to proceed while `Password must be minimal 6 characters long.` remains visible.
    And With an eight-character password, the displayed minimum-length message disappears.
    And The mismatch is a possible defect, not a confirmed defect; untested character-class combinations remain [verify].
  @FR-AUTH-029 @P1
  Scenario: After successful login, Toolshop shall redirect the user to the `My account` page
    Given an approved project-owned customer account is available at the Login page
    When the customer submits valid credentials
    Then the resulting page is `My account` at `/account`.
  @FR-AUTH-030 @P1
  Scenario: After successful login, Toolshop shall display the authenticated user’s name in the top section of the UI
    Given an approved project-owned customer account is available at the Login page
    When the customer submits valid credentials
    Then the authenticated user’s name is visible in the top section.
  @FR-AUTH-031 @P1
  Scenario: Login with invalid credentials shall be rejected with `Invalid email or password`
    Given a guest is on the Login page with invalid credentials entered
    When the guest submits invalid credentials on Login
    Then login does not succeed and the exact message `Invalid email or password` is visible.
  @FR-AUTH-032 @P2
  Scenario: [verify] The expected outcome after activating `Sign in with Google` is not established by the available evidence
    Given a guest is on the Login page and the `Sign in with Google` button is visible
    When the guest activates `Sign in with Google`
    Then The button is present, but the expected activation outcome remains [verify]; the normal-app popup or other user-visible result must be recorded before defining a pass/fail expectation.
  @FR-AUTH-033 @P2
  Scenario: After a password recovery request is accepted, Toolshop shall prompt the user to enter a new password
    Given the password-recovery request has been accepted
    When the customer continues the recovery flow
    Then the customer is prompted to enter a new password.
  @FR-AUTH-034 @P2
  Scenario: After the user submits the new password in the recovery flow, Toolshop shall redirect the user to the `My account` page
    Given the recovery flow is at the new-password submission step
    When the customer submits the new password in the recovery flow
    Then the customer is redirected to `My account` at `/account`.