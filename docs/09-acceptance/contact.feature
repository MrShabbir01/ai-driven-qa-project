Feature: Contact acceptance criteria
  Contact form controls and evidence-backed validation behavior from SRS v1.2.
  @FR-CONTACT-001 @P1
  Scenario: The Contact page shall be available at `/contact` and display the heading `Contact`
    Given a visitor is on Toolshop
    When the visitor opens `/contact`
    Then the exact heading `Contact` is visible.
  @FR-CONTACT-002 @P2
  Scenario: The Contact page shall display `Hello Jane Doe, please fill out this form to submit your message.`
    Given the recorded Contact page is open
    When the visitor views the Contact page
    Then the exact greeting is visible.
  @FR-CONTACT-003 @P1
  Scenario: The Contact form shall expose a required Subject dropdown with the default option `Select a subject *`
    Given the Contact form is open before a Subject is selected
    When the visitor views the Contact form before selecting a Subject
    Then the Subject dropdown and exact default option `Select a subject *` are visible.
  @FR-CONTACT-004 @P2
  Scenario: The Subject dropdown shall offer `Customer service`, `Webmaster`, `Return`, `Payments`, `Warranty`, and `Status of my order`
    Given the Contact form is open with the Subject dropdown available
    When the visitor opens the Subject dropdown
    Then each of the six exact options is available.
  @FR-CONTACT-005 @P1
  Scenario: Submitting the Contact form without selecting a Subject shall display `Subject is required`
    Given the Contact form is open with no Subject selected
    When the visitor activates `Send` without selecting a Subject
    Then The exact text `Subject is required` is visible.
  @FR-CONTACT-006 @P1
  Scenario: The Contact form shall expose the required `Message *` textarea
    Given the recorded Contact page is open
    When the visitor views the Contact form
    Then A textarea labelled exactly `Message *` is visible.
  @FR-CONTACT-007 @P1
  Scenario: Submitting the Contact form with Message empty shall display `Message is required`
    Given the Contact form is open with Message empty
    When the visitor activates `Send` with Message empty
    Then The exact text `Message is required` is visible.
  @FR-CONTACT-008 @P2
  Scenario: The Contact form shall expose an optional Attachment file input and enforce the observed text/non-text file outcomes
    Given the Contact form is open and no file has been selected
    When the visitor views the empty Attachment control and the two recorded file-validation examples
    Then With no file selected, the Attachment input displays `No file selected.`
    And The tested non-text file displays `File should be empty`; the tested `.txt` file is accepted without a validation message.
    And File-size handling and behavior for other extensions remain [verify].
  @FR-CONTACT-009 @P2
  Scenario: The Contact form shall display the attachment helper text `Only files with the txt extension are allowed, and files must be 0kb.`
    Given the recorded Contact page is open
    When the visitor views the Attachment helper text
    Then The exact helper text `Only files with the txt extension are allowed, and files must be 0kb.` is visible below Attachment.
  @FR-CONTACT-010 @P2
  Scenario: The Contact form shall expose a `Browse...` control for Attachment selection
    Given the recorded Contact page is open
    When the visitor views the Attachment input control
    Then The Attachment input exposes the `Browse...` control.
  @FR-CONTACT-011 @P1
  Scenario: The Contact form shall expose a `Send` submit button
    Given the recorded Contact page is open
    When the visitor views the Contact form
    Then A button labelled exactly `Send` is visible. This checks the observed control only.