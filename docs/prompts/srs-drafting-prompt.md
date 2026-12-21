# Prompt: Draft one SRS feature area

You are assisting with the AI-Driven QA Project for Toolshop.

Feature area only: [INSERT FEATURE AREA].

Sources:
- Checked-in Toolshop OpenAPI document: [INSERT EXACT PATH / VERSION].
- Normal live application observations: [INSERT EVIDENCE LINKS OR NOTES].
- Existing SRS: `docs/01-srs.md` (if present).

Rules:
1. Do not invent UI behavior, fields, validation messages, endpoints, HTTP methods, status codes, or business rules.
2. Separate API-spec facts from UI observations.
3. Mark unresolved claims `[verify]` and state how to verify them.
4. Give each requirement a unique ID, priority (P1/P2/P3), and testable acceptance criteria.
5. Include negative and boundary behavior only when supported; otherwise list it as an open question.
6. Cite the precise source location or evidence item.
7. Do not write requirements for other feature areas.

Return a requirements table (ID, requirement, priority, acceptance criteria, source), followed by open questions, assumptions, and missing evidence. Do not edit files; return a draft for human review.
