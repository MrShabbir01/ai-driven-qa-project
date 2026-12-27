Feature: Product catalogue acceptance criteria
  Catalogue UI behavior and recorded snapshots from SRS v1.2.
  @FR-CAT-001 @P1
  Scenario: The Home catalogue shall expose a Search field with the placeholder `Search` and display matching and no-match search results
    Given a visitor is on the Home catalogue page
    When the visitor searches for a known product name and then for `123`
    Then A search for a known product name returns the corresponding product.
    And A search for `123` displays `0 products found for '123'` and `There are no products found.`
  @FR-CAT-002 @P1
  Scenario: The Home catalogue shall expose a Search submit button
    Given a visitor is on the Home catalogue page
    When the visitor views the Home catalogue controls
    Then A `Search` submit button is visible. This checks the control only.
  @FR-CAT-003 @P2
  Scenario: The Home catalogue shall expose an `X` search reset button that clears the search
    Given a visitor is on the Home catalogue page with a search term entered
    When the visitor activates the `X` search reset button
    Then the Search field is empty.
  @FR-CAT-004 @P2
  Scenario: The Home catalogue Sort dropdown shall offer the recorded sort choices and sort by name in the selected alphabetical direction
    Given a visitor is on the Home catalogue page with the Sort dropdown available
    When the visitor opens Sort and selects each of the two documented name directions
    Then The six recorded sort choices are available.
    And `Name (A - Z)` orders products alphabetically ascending, and `Name (Z - A)` orders them alphabetically descending.
    And the outcomes of the four other sort choices remain [verify] (OQ-CAT-02).
  @FR-CAT-005 @P2
  Scenario: The Home catalogue shall expose a dual-handle Price Range slider with displayed endpoints `1` and `200`
    Given a visitor is on the Home catalogue page
    When the visitor views the Price Range control
    Then the Price Range control has two handles and displays endpoint values `1` and `200`.
  @FR-CAT-006 @P2
  Scenario: The Home catalogue shall expose a `Filters` toggle and the labels `By category:`, `By brand:`, `Sustainability:`, and `Show only eco-friendly products`
    Given a visitor is on the Home catalogue page
    When the visitor opens Filters
    Then the `Filters` control and all four exact labels are visible. This does not assert filter results.
  @FR-CAT-007 @P2
  Scenario: The Home catalogue category filter shall expose `Hand Tools`, `Power Tools`, and `Other` with the recorded subcategory options
    Given a visitor is on the Home catalogue page
    When the visitor opens the category filter options
    Then the exact options are present: Hand Tools—`Hammer`, `Hand Saw`, `Wrench`, `Screwdriver`, `Pliers`, `Chisels`, `Measures`; Power Tools—`Grinder`, `Sander`, `Saw`, `Drill`; Other—`Tool Belts`, `Storage Solutions`, `Workbench`, `Safety Gear`, `Fasteners`.
  @FR-CAT-008 @P2
  Scenario: The Home catalogue brand filter shall expose `ForgeFlex Tools` and `MightyCraft Hardware`
    Given a visitor is on the Home catalogue page
    When the visitor opens the brand filter options
    Then Both exact brand names are available.
  @FR-CAT-009 @P2
  Scenario: The Home catalogue shall expose the `Show only eco-friendly products` checkbox
    Given a visitor is on the Home catalogue page
    When the visitor views the eco-friendly filter control
    Then the checkbox with the exact label `Show only eco-friendly products` is visible. This does not assert filtering results.
  @FR-CAT-010 @P1
  Scenario: The Home catalogue’s recorded first-page product listing and prices shall be retained as a test data snapshot, not as universal catalogue values
    Given the recorded Home first-page snapshot or an approved fixture reproducing it is displayed
    When the visitor views the recorded product listing
    Then the nine product names and prices match the inventory: `Combination Pliers` `$14.15`; `Pliers` `$12.01`; `Bolt Cutters` `$48.41`; `Long Nose Pliers` `$14.24`; `Slip Joint Pliers` `$9.17`; `Claw Hammer with Shock Reduction Grip` `$13.41`; `Hammer` `$12.58`; `Claw Hammer` `$11.48`; `Thor Hammer` `$11.14`.
  @FR-CAT-011 @P2
  Scenario: The Home catalogue shall show the `Out of stock` badge for `Long Nose Pliers` in the recorded listing
    Given the recorded Home first-page listing is displayed
    When the visitor views the recorded product listing
    Then the `Long Nose Pliers` card shows the exact badge `Out of stock`.
  @FR-CAT-013 @P1
  Scenario: Activating the `Combination Pliers` Home product card shall navigate to its recorded product route
    Given the Home catalogue displays the `Combination Pliers` product card
    When the visitor activates the `Combination Pliers` product card
    Then the browser navigates to `/product/01MAS04BQC4XSCRW5ZF7W2VGVC`.
  @FR-CAT-014 @P2
  Scenario: The Home catalogue shall show pagination controls labelled `«`, `1`, `2`, `3`, `4`, `5`, and `»` in the recorded listing
    Given the recorded Home first-page listing is displayed
    When the visitor views the recorded Home pagination controls
    Then All seven exact pagination labels are visible. This does not assert the resulting page after activation.
  @FR-CAT-015 @P1
  Scenario: The Categories navigation shall link to Hand Tools, Power Tools, Other, Special Tools, and Rentals at their recorded routes
    Given the Categories navigation is available to the visitor
    When the visitor opens Categories and inspects its five destination links
    Then the five links lead respectively to `/category/hand-tools`, `/category/power-tools`, `/category/other`, `/category/special-tools`, and `/rentals`.
  @FR-CAT-016 @P1
  Scenario: The Hand Tools catalogue route shall display the heading `Category: Hand Tools`
    Given the visitor is on Toolshop
    When the visitor opens `/category/hand-tools`
    Then the exact heading `Category: Hand Tools` is visible.
  @FR-CAT-017 @P1
  Scenario: The Power Tools catalogue route shall display the heading `Category: Power Tools`
    Given the visitor is on Toolshop
    When the visitor opens `/category/power-tools`
    Then the exact heading `Category: Power Tools` is visible.
  @FR-CAT-018 @P2
  Scenario: The Other catalogue route shall display the heading `Category: Other` and the recorded ECO badges
    Given the visitor is on Toolshop
    When the visitor opens `/category/other`
    Then the exact heading `Category: Other` is visible, and each of `Safety Goggles`, `Safety Helmet Face Shield`, `Protective Gloves`, `Super-thin Protection Gloves`, `Construction Helmet`, and `Ear Protection` has an `ECO` badge in the recorded listing.
  @FR-CAT-019 @P2
  Scenario: The Special Tools catalogue route shall display the empty-state message `There are no products found.`
    Given the visitor is on Toolshop with the recorded empty state for `/category/special-tools`
    When the visitor opens `/category/special-tools`
    Then The exact text `There are no products found.` is visible.
  @FR-CAT-020 @P2
  Scenario: The recorded category pages shall expose the Sort and Filters controls; selecting a category or brand filter individually shall display corresponding products
    Given one of the recorded category pages is open
    When the visitor checks the category/brand filters individually on the recorded category pages
    Then the Sort and Filters controls and recorded category, brand, and sustainability labels are visible.
    And Applying a category filter individually displays corresponding category products; applying a brand filter individually displays corresponding brand products.
    And combined-filter, empty-result, and eco-friendly-filter outcomes remain [verify] (OQ-CAT-04); pagination results remain [verify] (OQ-CAT-05).
  @FR-CAT-021 @P2
  Scenario: The recorded Hand Tools listing shall show `Out of stock` badges on `Long Nose Pliers` and `Claw Hammer`
    Given the recorded first page of `/category/hand-tools` is displayed
    When the visitor views the recorded Hand Tools listing
    Then Both named cards show the exact badge `Out of stock`.