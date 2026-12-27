Feature: Product details acceptance criteria
  Combination Pliers and related product UI behavior from SRS v1.2.
  @FR-PROD-001 @P1
  Scenario: The product page at `/product/01MAS04BQC4XSCRW5ZF7W2VGVC` shall display the product name `Combination Pliers`
    Given the recorded Combination Pliers product page is open
    When the visitor views the Combination Pliers product page
    Then the heading `Combination Pliers` is visible.
  @FR-PROD-002 @P1
  Scenario: The product page shall display the category badge `Pliers`
    Given the recorded Combination Pliers product page is open
    When the visitor views the Combination Pliers product page
    Then the exact badge `Pliers` is visible.
  @FR-PROD-003 @P1
  Scenario: The product page shall display the brand badge `ForgeFlex Tools`
    Given the recorded Combination Pliers product page is open
    When the visitor views the Combination Pliers product page
    Then the exact badge `ForgeFlex Tools` is visible.
  @FR-PROD-004 @P1
  Scenario: The product page shall display the price `$14.15`
    Given the recorded Combination Pliers product page is open
    When the visitor views the Combination Pliers product page
    Then the exact price `$14.15` is visible.
  @FR-PROD-005 @P2
  Scenario: The product page shall display CO₂ rating options `A`, `B`, `C`, `D`, and `E`, with `D` highlighted
    Given the recorded Combination Pliers product page is open
    When the visitor views the Combination Pliers product page
    Then All five rating labels are visible and `D` is highlighted.
  @FR-PROD-006 @P1
  Scenario: The product page shall display the recorded product description: `Versatile combination pliers designed for gripping, bending, and cutting wire with ease. Featuring chrome vanadium steel construction with induction-hardened cutting edges, these pliers deliver excellent grip and leverage for a wide range of tasks. The precision-machined jaws combine flat gripping surfaces with a pipe-grip section and integrated wire cutter for true multi-purpose functionality. Ergonomic bi-component handles reduce hand fatigue during extended use and provide a secure hold even with oily or gloved hands. The joint is precisely fitted to eliminate play and ensure smooth operation over thousands of cycles. Ideal for electricians, mechanics, and DIY enthusiasts tackling everyday projects around the workshop or job site.`
    Given the recorded Combination Pliers product page is open
    When the visitor views the Combination Pliers product page
    Then the full displayed description matches the quoted text exactly.
  @FR-PROD-007 @P1
  Scenario: The product page shall display a product image for Combination Pliers
    Given the recorded Combination Pliers product page is open
    When the visitor views the Combination Pliers product page
    Then A product image is visible for `Combination Pliers`.
  @FR-PROD-008 @P2
  Scenario: The product image credit shall display `Photo by Helinton Fantin on Unsplash.`
    Given the recorded Combination Pliers product page is open
    When the visitor views the Combination Pliers product page
    Then the exact image credit `Photo by Helinton Fantin on Unsplash.` is visible.
  @FR-PROD-009 @P1
  Scenario: The Specifications section shall display `Handle Material` as `Bi-component`, `Length` as `200 mm`, `Material` as `Chrome Vanadium Steel`, `Warranty` as `2 years`, and `Weight` as `340 g`
    Given the recorded Combination Pliers product page is open
    When the visitor views the Combination Pliers product page
    Then All five label/value pairs are visible exactly as listed.
  @FR-PROD-010 @P1
  Scenario: The Quantity input shall display the default value `1` and shall not accept a quantity below 1
    Given the recorded Combination Pliers product page is open
    When the visitor views the Combination Pliers product page
    Then The Quantity input initially displays `1`.
    And The observed minimum quantity is `1`; a lower quantity is not accepted.
  @FR-PROD-011 @P2
  Scenario: The Quantity control shall expose a decrease quantity (`-`) button that decreases the quantity
    Given the recorded Combination Pliers page is open and Quantity is above its observed minimum
    When the visitor activates the decrease quantity (`-`) button
    Then The decrease (`-`) button reduces the quantity.
    And The observed minimum quantity is `1`.
  @FR-PROD-012 @P2
  Scenario: The Quantity control shall expose an increase quantity (`+`) button that increases quantity up to 99
    Given the recorded Combination Pliers page is open and Quantity is below its observed maximum
    When the visitor activates the increase quantity (`+`) button
    Then The increase (`+`) button raises the quantity.
    And The observed maximum quantity is `99`.
  @FR-PROD-013 @P2
  Scenario: The Quantity control shall expose an editable Quantity input and display validation when quantity exceeds 99
    Given the recorded Combination Pliers page is open with the Quantity input available
    When the visitor enters a quantity greater than 99
    Then The Quantity input accepts direct entry.
    And For a value greater than 99, the UI displays `You can order product at most 99 of this item`.
  @FR-PROD-014 @P1
  Scenario: The product page shall expose an `Add to cart` button and show visible confirmation when activated
    Given the recorded Combination Pliers page is open in the signed-in state shown by the evidence
    When the signed-in customer activates `Add to cart`
    Then The UI displays `Product added to shipping cart` and a cart icon appears beside the signed-in username.
    And Persistence after refresh or across sessions is not established.
  @FR-PROD-015 @P2
  Scenario: The product page shall expose an `Add to favourites` button
    Given the recorded Combination Pliers product page is open
    When the visitor views the Combination Pliers product page
    Then the `Add to favourites` button is visible. This checks control presence only.
  @FR-PROD-016 @P2
  Scenario: The product page shall expose a `Compare` button
    Given the recorded Combination Pliers product page is open
    When the visitor views the Combination Pliers product page
    Then the `Compare` button is visible. This checks control presence only.
  @FR-PROD-017 @P2
  Scenario: The Related products section shall display cards for `Pliers`, `Bolt Cutters`, `Long Nose Pliers`, and `Slip Joint Pliers`, each with a `More information` link
    Given the recorded Combination Pliers product page is open
    When the visitor views the Combination Pliers product page
    Then All four named cards and their exact `More information` links are visible.
  @FR-PROD-018 @P2
  Scenario: The Related products cards shall display a product image for each of the four recorded related products
    Given the recorded Combination Pliers product page is open
    When the visitor views the Combination Pliers product page
    Then an image is visible on each of the `Pliers`, `Bolt Cutters`, `Long Nose Pliers`, and `Slip Joint Pliers` cards.
  @FR-PROD-019 @P2
  Scenario: Each Related products `More information` link shall navigate to that product's recorded route
    Given the recorded Combination Pliers product page is open
    When the visitor follows each related product `More information` link in turn
    Then The links navigate to their recorded routes: `Pliers` → `/product/01MAF7PY7GKNMMGHBS03Y806D6`; `Bolt Cutters` → `/product/01MAF7PY7J2YR3ETA0Z3R3NC8A`; `Long Nose Pliers` → `/product/01MAF7PY7M0NDRZMZC75GC19M5`; `Slip Joint Pliers` → `/product/01MAF7PY7ND6WNZ34NHEE89CRD`.