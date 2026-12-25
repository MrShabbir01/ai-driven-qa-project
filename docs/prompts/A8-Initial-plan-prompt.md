# Initial Documentation Planning — Plan Mode

You are working on the AI-ASSISTED-TESTING project.

Your task is to investigate the requested documentation task and prepare a detailed, evidence-based implementation plan.

**IMPORTANT: Planning only. Do not create, edit, delete, or modify any project files.**

## 1. Understand the project

Before preparing the plan:

1. Read `AGENTS.md` and follow its instructions.
2. Inspect the existing project structure and relevant documentation.
3. Review the current versions of related documents, including requirements, architecture, data models, interfaces, previous decisions, and AI evidence logs where relevant.
4. Inspect relevant source code, configuration, API specifications, and existing test assets when they affect the requested task.
5. Inspect relevant installed project skills and their instructions if available.
6. Identify dependencies between the requested task and previously completed project tasks.

Do not assume that a document, feature, test, or implementation exists simply because an earlier plan proposed it.

## 2. Establish evidence

Base your analysis on available project evidence.

For every important conclusion:

- Identify the source supporting it.
- Distinguish verified facts from assumptions and recommendations.
- Mark unverified information as `[verify]`.
- Identify missing, contradictory, or incomplete evidence.
- Do not invent application behaviour, API capabilities, implementation details, or project decisions.
- Do not silently resolve contradictions between project documents.

Use existing project terminology, requirement IDs, interface IDs, and document conventions wherever applicable.

## 3. Analyse the requested task

Identify:

- The purpose and expected outcome.
- Required deliverables and their expected locations.
- Relevant existing documents and dependencies.
- Information that must be researched or verified.
- Important design or implementation alternatives.
- Risks, constraints, and unresolved questions.
- Required human decisions or approvals.
- Required updates to AI usage and review evidence.

Consider whether the task requires an independent AI review after the initial draft and before final acceptance.

## 4. Prepare the implementation plan

Present a clear plan containing:

1. Task understanding and scope.
2. Relevant project evidence.
3. Existing documents or files that must be consulted.
4. Proposed deliverables and document structure.
5. Main content to include in each deliverable.
6. Decisions or alternatives that need consideration.
7. Traceability requirements.
8. Risks and unresolved questions.
9. AI usage/review log updates required.
10. Validation and quality checks.
11. Files that must remain unchanged.
12. A human approval checklist.

The plan must be specific enough that another Codex session can execute it without relying on undocumented assumptions from this planning session.

## 5. Project governance

Follow these principles:

- AI proposes; the human decides.
- Do not mark proposed decisions as accepted without explicit human approval.
- Preserve the alternatives considered and explain why an option was selected or rejected.
- Keep unresolved questions and evidence gaps visible.
- Do not modify existing approved decisions without explicit authorization.
- Do not change dependencies, application code, test configuration, CI workflows, or unrelated documentation unless the task explicitly requires it.
- Preserve previous AI usage and review history.
- Never invent human approvals, review findings, or verification results.
- Keep sensitive credentials and tokens out of documentation and Git.

## 6. Final response

Present the implementation plan for human review.

Clearly identify:
- What you intend to create or update.
- Why each change is necessary.
- What evidence supports the proposed content.
- What remains uncertain.
- What requires human approval.

**Stop after presenting the plan. Wait for explicit human approval and a separate execution prompt before modifying any files.**

Do not create files, implement changes, commit, or push during this planning phase.