We are starting B1 of the AI-ASSISTED-TESTING project.

Task: AI-generated Test Plan.

Required deliverable:
docs/08-test-plan.md

Stay in Plan Mode. This is a planning-only task. Do not create, edit, delete, rename, stage, or commit any files.

1. Context and source documents

Inspect the repository and its current state.

Read and use the following project artifacts as primary sources:

AGENTS.md

docs/01-srs.md — use the latest approved SRS version.

docs/02-architecture.md

docs/03-data-model.md

docs/04-interfaces.md

docs/05-adr/0001-framework.md

docs/05-adr/0002-test-data-and-auth.md

docs/06-compliance-review.md

docs/07-qa-strategy.md — use the approved V2.

Existing AI usage and review logs.

Also inspect the existing repository structure, Playwright configuration, package information, CI configuration, and current implementation state.

Do not assume that planned architecture or documented decisions have already been implemented.

If a required document is missing, outdated, or inconsistent, identify that in the plan rather than inventing its contents.

2. Planning objectives

Prepare a detailed implementation plan for docs/08-test-plan.md.

The test plan must address all the following areas:

Test plan purpose and objectives.

Test scope:

In-scope features and requirements.

Out-of-scope features.

UI and API testing boundaries.

Test approach and strategy.

Test levels:

Component or unit testing, where applicable.

API testing.

UI and integration testing.

End-to-end testing.

Accessibility testing.

Cross-browser testing.

Test environments and required configuration.

Test data strategy, ownership, isolation, creation, and cleanup.

Authentication and authorization testing approach.

Roles and responsibilities for this individual project.

Test schedule and task dependencies across B1–B11.

Risks and mitigation strategies.

Measurable entry criteria.

Measurable exit criteria.

Suspension and resumption criteria.

Test deliverables and reporting.

3. Important project constraints

The project uses JavaScript and Playwright Test.

The target application is Practice Software Testing Toolshop.

The project is individually managed.

Follow the accepted ADRs from A8.

Maintain traceability to SRS requirement IDs.

Respect the approved QA Strategy V2.

Do not invent application behavior, API contracts, environment capabilities, or test results.

Clearly distinguish confirmed facts, planned activities, assumptions, and unresolved questions.

Preserve [verify] markers where evidence is insufficient.

Do not claim that tests, environments, fixtures, or CI capabilities exist unless repository inspection confirms them.

Do not introduce implementation decisions that conflict with accepted ADRs.

4. Review and evidence workflow

The B1 deliverable must receive one independent AI review after the initial draft.

Include the planned review workflow:

Initial AI-generated test plan.

Independent AI review.

Human decision for each finding: Accepted, Changed, or Rejected.

Application of approved corrections to produce V2.

Review log and usage log updates.

Final validation before commit.

Do not perform these activities during the planning stage.

5. Output required

Produce a detailed, actionable plan containing:

Repository inspection findings.

Source documents and dependencies.

Proposed document structure.

Content to include in each section.

Requirement traceability approach.

Validation strategy.

Potential risks and unresolved questions.

Files expected to be created or updated.

Clear implementation sequence.

Identify any decisions that require my approval.

Do not start implementation. Wait for my review and approval of the plan.