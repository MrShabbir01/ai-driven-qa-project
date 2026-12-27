import { expect, test } from '../../src/fixtures/api-test.js';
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

function isProductResponse(value) {
  return optionalFieldsMatch(value, {
    id: field => typeof field === 'string',
    name: field => typeof field === 'string',
    description: field => typeof field === 'string',
    price: field => typeof field === 'number',
    is_location_offer: field => typeof field === 'boolean',
    is_rental: field => typeof field === 'boolean',
    in_stock: field => typeof field === 'boolean',
    co2_rating: field => typeof field === 'string',
    is_eco_friendly: field => typeof field === 'boolean',
    brand: isObjectRecord,
    category: isObjectRecord,
    product_image: isObjectRecord,
    spec_unit: field => field === null || typeof field === 'string',
  });
}

function isPaginatedProductResponse(value) {
  return optionalFieldsMatch(value, {
    current_page: field => Number.isInteger(field),
    data: field => Array.isArray(field) && field.every(isProductResponse),
    from: field => Number.isInteger(field),
    last_page: field => Number.isInteger(field),
    per_page: field => Number.isInteger(field),
    to: field => Number.isInteger(field),
    total: field => Number.isInteger(field),
  });
}

test('OpenAPI documents the non-mutating products list response', async () => {
  const document = await loadOpenApiDocument();
  const operation = document.paths['/products']?.get;
  const responseSchema = operation?.responses?.['200']?.content?.['application/json']?.schema;
  const productSchema = resolveLocalReference(
    document,
    responseSchema?.properties?.data?.items?.$ref,
  );

  const contractIsValid =
    operation?.operationId === 'getProducts' &&
    responseSchema?.type === 'object' &&
    responseSchema.properties?.current_page?.type === 'integer' &&
    responseSchema.properties?.data?.type === 'array' &&
    responseSchema.properties?.last_page?.type === 'integer' &&
    responseSchema.properties?.total?.type === 'integer' &&
    productSchema?.properties?.id?.type === 'string' &&
    productSchema?.properties?.name?.type === 'string';

  expect(contractIsValid).toBe(true);
});

test('GET /products returns a documented response shape', async ({ apiClient }) => {
  const response = await apiClient.getProducts();
  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(isPaginatedProductResponse(responseBody)).toBe(true);
});
