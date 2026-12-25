# A6 — Interfaces and Integration Points: Initial Draft

Act as a senior QA architect and API interface designer. Create `docs/04-interfaces.md`, an initial evidence-based interface and integration-point specification for Practice Software Testing Toolshop.

Inspect `AGENTS.md`, SRS v1.1, architecture, data model, AI review and usage logs, checked-in OpenAPI, feature inventory, relevant screenshots/evidence, and official Sprint 5 — Full Platform documentation already identified in the project. Locate and report actual paths if they differ.

Document at least 15 uniquely identified interfaces. Each needs request, response, authentication, error cases, at least two proposed contract-test ideas, and existing SRS IDs. Prefer the 17 selected customer-facing API requirements and exact OpenAPI operation IDs/method-path pairs. Resolve schema references, allOf, and security inheritance; distinguish missing requiredness from optional fields. Do not treat all 81 OpenAPI operations as in-scope customer interfaces.

Required sections: purpose/scope and version; inventory table; detailed interface specifications; logical cross-interface flows; external boundaries (identity/social login, TOTP, payment, email, PDF, contact/chat); SRS API traceability; risks/open questions. State explicitly that OpenAPI does not prove the observed browser frontend calls each operation. Separate [Observed], [Contract], [Official Documentation], [Inferred], and [verify] claims. Do not invent API/UI behavior, schemas, auth, errors, providers, runtime behavior, tests run, or test results. Proposed tests must include clear schema/status oracles, otherwise mark `[verify]` and say what is needed.

Update `docs/00-ai-usage-log.md` with A6, actual tool/model only if known, this prompt filename, AI output, human changes only if known, and leave time saved for the human. Do not update the review log. Only create/update `docs/04-interfaces.md`, `docs/00-ai-usage-log.md`, and this prompt. Do not edit source requirements/evidence/code/config; do not install dependencies, call live APIs, alter application data, commit, or push.

Validate interface count and required sections, operation IDs/method-paths, schemas/security, all 17 API requirement IDs, valid FR IDs, test proposal labeling, unsupported integration claims, `git diff --check`, and changed-file allowlist. Stop after the initial draft; do not conduct independent review or make post-review corrections.
