Feature: Conditional non-functional acceptance criteria
  Conditional proposed NFR scenarios only; targets remain [verify] until evidence or human approval.
  @NFR-001 @P1 @verify
  Scenario: [verify] On the agreed baseline client and network, Home (`/`), Login (`/auth/login`), Combination Pliers (`/product/01MAS04BQC4XSCRW5ZF7W2VGVC`), Cart (`/checkout`), My account (`/account`), and Contact (`/contact`) shall each reach First Contentful Paint within 3 seconds at the 95th percentile over 30 cold navigations per page
    Given the proposed target has not been confirmed by the owner
    When the owner reviews the proposed method for NFR-001: browser performance entries for each of the six listed routes; pass if each page's measured p95 is ≤3 s over 30 cold runs, fail otherwise.
    Then the proposed requirement remains conditional [verify]: On the agreed baseline client and network, Home (`/`), Login (`/auth/login`), Combination Pliers (`/product/01MAS04BQC4XSCRW5ZF7W2VGVC`), Cart (`/checkout`), My account (`/account`), and Contact (`/contact`) shall each reach First Contentful Paint within 3 seconds at the 95th percentile over 30 cold navigations per page.
    And no target is treated as approved and no result is claimed (OQ-NFR-01)
  @NFR-002 @P1 @verify
  Scenario: [verify] Each of the 17 selected in-scope API operations in Section 4 shall respond within 2 seconds at the 95th percentile under 10 concurrent clients
    Given the proposed target has not been confirmed by the owner
    When the owner reviews the proposed method for NFR-002: 100 requests per operation in an approved test environment; pass if p95 latency per operation is ≤2 s, fail otherwise.
    Then the proposed requirement remains conditional [verify]: Each of the 17 selected in-scope API operations in Section 4 shall respond within 2 seconds at the 95th percentile under 10 concurrent clients.
    And no target is treated as approved and no result is claimed (OQ-NFR-01)
  @NFR-003 @P1 @verify
  Scenario: [verify] The customer application and API shall each have monthly availability of at least 99.5%
    Given the proposed target has not been confirmed by the owner
    When the owner reviews the proposed method for NFR-003: successful probes at 1-minute intervals for a calendar month using human-approved probe targets; pass if availability is ≥99.5% for each service, applying only an agreed maintenance exclusion.
    Then the proposed requirement remains conditional [verify]: The customer application and API shall each have monthly availability of at least 99.5%.
    And no target is treated as approved and no result is claimed (OQ-NFR-02)
  @NFR-004 @P1 @verify
  Scenario: [verify] Under a 10-client, 30-minute representative customer-journey run, at least 99% of requests shall complete without an unexpected HTTP 5xx response or unhandled client error
    Given the proposed target has not been confirmed by the owner
    When the owner reviews the proposed method for NFR-004: the agreed journey mix in staging and count all requests; pass at ≥99% free of those errors, fail otherwise.
    Then the proposed requirement remains conditional [verify]: Under a 10-client, 30-minute representative customer-journey run, at least 99% of requests shall complete without an unexpected HTTP 5xx response or unhandled client error.
    And no target is treated as approved and no result is claimed (OQ-NFR-03)
  @NFR-005 @P1 @verify @bounded-smoke
  Scenario: [verify] The bounded P1 browser smoke suite shall pass in the supported versions of Chromium, Firefox, and WebKit. Its current evidence-supported coverage is: (a) guest Login page and empty-field validation (FR-AUTH-001–003); (b) Home Search control and Combination Pliers route (FR-CAT-001, FR-CAT-013); (c) recorded Cart state and Continue as Guest empty-field validation (FR-CHECK-001–004, FR-CHECK-009, FR-CHECK-015–022); and (d) Contact required-field validation (FR-CONTACT-001, FR-CONTACT-003, FR-CONTACT-005–007). This is a bounded smoke set, not every P1 requirement or a successful purchase journey
    Given the NFR-005 smoke scope is limited to the four evidence-supported journeys and browser versions and environment remain unapproved
    When the owner reviews the bounded scope and its browser and environment prerequisites
    Then only the bounded NFR-005 smoke subset is in scope; this scenario does not claim all NFR-005 criteria are verified
    And no execution result is claimed; browser-version and environment approval remain [verify] (OQ-NFR-04; OQ-SCOPE-01)
  @NFR-006 @P2 @verify
  Scenario: [verify] The agreed customer pages shall have no serious or critical violations reported by the approved automated accessibility scan, and the listed P1 smoke-suite controls shall be operable by keyboard. This target does not claim full WCAG 2.2 Level AA conformance
    Given the proposed target has not been confirmed by the owner
    When the owner reviews the proposed method for NFR-006: the approved axe-core scan on each agreed page and manually check keyboard-only operation for the NFR-005 smoke-suite controls; pass with zero serious/critical automated findings and all listed controls operable by keyboard. These checks alone do not establish full WCAG conformance.
    Then the proposed requirement remains conditional [verify]: The agreed customer pages shall have no serious or critical violations reported by the approved automated accessibility scan, and the listed P1 smoke-suite controls shall be operable by keyboard. This target does not claim full WCAG 2.2 Level AA conformance.
    And no target is treated as approved and no result is claimed (OQ-NFR-05)
  @NFR-007 @P1 @verify
  Scenario: [verify] All customer application and API connections shall negotiate TLS 1.2 or higher
    Given the proposed target has not been confirmed by the owner
    When the owner reviews the proposed method for NFR-007: negotiated TLS versions for each public HTTPS origin using an approved TLS scanner; pass if no connection negotiates below TLS 1.2.
    Then the proposed requirement remains conditional [verify]: All customer application and API connections shall negotiate TLS 1.2 or higher.
    And no target is treated as approved and no result is claimed (OQ-NFR-06)
  @NFR-008 @P1 @verify
  Scenario: [verify] After `GET /users/logout`, a previously issued access token shall no longer authorize protected API requests within 60 seconds
    Given the proposed target has not been confirmed by the owner
    When the owner reviews the proposed method for NFR-008: retain the test token, call a protected operation, call `GET /users/logout`, then retry `GET /users/me` at 60 seconds; pass if the post-logout request receives the documented `401` response.
    Then the proposed requirement remains conditional [verify]: After `GET /users/logout`, a previously issued access token shall no longer authorize protected API requests within 60 seconds.
    And no target is treated as approved and no result is claimed (OQ-NFR-07)
  @NFR-009 @P2 @verify
  Scenario: [verify] At least 99.9% of successfully created invoices shall remain retrievable by their documented `id` for 30 days after creation
    Given the proposed target has not been confirmed by the owner
    When the owner reviews the proposed method for NFR-009: non-production environment, sample created invoices and retrieve them at 1 day and 30 days; pass if at least 99.9% return the invoice record at both checks.
    Then the proposed requirement remains conditional [verify]: At least 99.9% of successfully created invoices shall remain retrievable by their documented `id` for 30 days after creation.
    And no target is treated as approved and no result is claimed (OQ-NFR-08)
  @NFR-010 @P2 @verify
  Scenario: [verify] Following a declared service outage, the customer application and API shall be restored within 4 hours with no more than 15 minutes of committed data loss
    Given the proposed target has not been confirmed by the owner
    When the owner reviews the proposed method for NFR-010: a recorded disaster-recovery exercise; pass if measured recovery time is ≤4 hours and recovery-point loss is ≤15 minutes.
    Then the proposed requirement remains conditional [verify]: Following a declared service outage, the customer application and API shall be restored within 4 hours with no more than 15 minutes of committed data loss.
    And no target is treated as approved and no result is claimed (OQ-NFR-09)
  @NFR-011 @P2 @verify
  Scenario: [verify] At 100 concurrent customer sessions, the primary page and API response targets in NFR-001 and NFR-002 shall remain satisfied for 30 minutes
    Given the proposed target has not been confirmed by the owner
    When the owner reviews the proposed method for NFR-011: a 30-minute load test at 100 concurrent sessions; pass if both NFR-001 and NFR-002 thresholds hold throughout the measured interval.
    Then the proposed requirement remains conditional [verify]: At 100 concurrent customer sessions, the primary page and API response targets in NFR-001 and NFR-002 shall remain satisfied for 30 minutes.
    And no target is treated as approved and no result is claimed (OQ-NFR-10; OQ-NFR-01; OQ-NFR-02)