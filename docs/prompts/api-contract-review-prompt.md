# Prompt: Review an API contract against OpenAPI

Review the proposed API description or API test cases against the checked-in Toolshop OpenAPI specification.

Inputs:
- OpenAPI file: [INSERT EXACT PATH].
- Proposed artifact: [PASTE TEXT OR INSERT PATH].
- Related SRS IDs: [INSERT IDS, IF AVAILABLE].

Rules:
1. Treat OpenAPI as the source for documented paths, methods, parameters, schemas, security declarations, and documented responses.
2. Do not infer undocumented endpoints or fields.
3. A specification does not prove deployed runtime behavior.
4. Identify missing, extra, contradictory, or ambiguous contract details.
5. Do not include credentials, tokens, personal data, or secrets.
6. Give the exact OpenAPI path/operation/schema reference where possible.
7. Do not modify the artifact.

Return findings with ID, location, issue, evidence, severity, suggested correction, and confidence. List live-system verification questions separately.
