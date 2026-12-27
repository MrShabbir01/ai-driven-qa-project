import { expect, test } from '../../src/fixtures/api-test.js';
import { requireToolshopCredentials } from '../../src/config/environment.js';
import {
  loadOpenApiDocument,
  resolveLocalReference,
} from '../../src/api/openapi-contract.js';

function isObjectRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function optionalFieldsMatch(value, validators) {
  return (
    isObjectRecord(value) &&
    Object.entries(validators).every(([name, validate]) =>
      !Object.hasOwn(value, name) || validate(value[name]),
    )
  );
}

function isAddressResponse(value) {
  return optionalFieldsMatch(value, {
    street: field => typeof field === 'string',
    house_number: field => field === null || typeof field === 'string',
    city: field => typeof field === 'string',
    state: field => field === null || typeof field === 'string',
    country: field => typeof field === 'string',
    postal_code: field => field === null || typeof field === 'string',
  });
}

function isUserResponse(value) {
  return optionalFieldsMatch(value, {
    first_name: field => typeof field === 'string',
    last_name: field => typeof field === 'string',
    address: isAddressResponse,
    phone: field => field === null || typeof field === 'string',
    dob: field => typeof field === 'string',
    email: field => typeof field === 'string',
    id: field => typeof field === 'string',
    provider: field => field === null || typeof field === 'string',
    totp_enabled: field => typeof field === 'boolean',
    enabled: field => typeof field === 'boolean',
    failed_login_attempts: field => field === null || Number.isInteger(field),
    created_at: field => typeof field === 'string',
  });
}

test('OpenAPI documents API login and bearer-protected current-user access', async () => {
  const document = await loadOpenApiDocument();
  const login = document.paths['/users/login']?.post;
  const currentUser = document.paths['/users/me']?.get;
  const loginRequestSchema = login?.requestBody?.content?.['application/json']?.schema;
  const loginResponseSchema = login?.responses?.['200']?.content?.['application/json']?.schema;
  const userResponseSchema = currentUser?.responses?.['200']?.content?.['application/json']?.schema;
  const tokenFields = loginResponseSchema?.properties ?? {};
  const resolvedUserSchema = userResponseSchema?.$ref
    ? resolveLocalReference(document, userResponseSchema.$ref)
    : userResponseSchema;

  const contractIsValid =
    login?.operationId === 'login-customer' &&
    ['email', 'password'].every(field => loginRequestSchema?.required?.includes(field)) &&
    tokenFields.access_token?.type === 'string' &&
    tokenFields.token_type?.type === 'string' &&
    tokenFields.expires_in?.type === 'number' &&
    currentUser?.security?.some(requirement => Object.hasOwn(requirement, 'apiAuth')) &&
    currentUser?.responses?.['401'] !== undefined &&
    resolvedUserSchema?.properties?.id?.type === 'string' &&
    resolvedUserSchema?.properties?.email?.type === 'string';

  expect(contractIsValid).toBe(true);
});

test('API login authorizes the documented current-user read', async ({ apiClient }) => {
  const { email, password } = requireToolshopCredentials();
  const loginResponse = await apiClient.loginCustomer(email, password);
  expect(loginResponse.status()).toBe(200);

  const tokenResponse = await loginResponse.json();
  const tokenResponseIsValid =
    isObjectRecord(tokenResponse) &&
    typeof tokenResponse.access_token === 'string' &&
    tokenResponse.access_token.length > 0 &&
    (!Object.hasOwn(tokenResponse, 'token_type') || typeof tokenResponse.token_type === 'string') &&
    (!Object.hasOwn(tokenResponse, 'expires_in') || typeof tokenResponse.expires_in === 'number');
  expect(tokenResponseIsValid).toBe(true);

  const currentUserResponse = await apiClient.getCurrentUser(tokenResponse.access_token);
  expect(currentUserResponse.status()).toBe(200);

  const currentUser = await currentUserResponse.json();
  expect(isUserResponse(currentUser)).toBe(true);
});
