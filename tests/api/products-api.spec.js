import { expect, test } from '../../src/fixtures/api-test.js';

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
    id: (field) => typeof field === 'string',
    name: (field) => typeof field === 'string',
    description: (field) => typeof field === 'string',
    price: (field) => typeof field === 'number',
    is_location_offer: (field) => typeof field === 'boolean',
    is_rental: (field) => typeof field === 'boolean',
    in_stock: (field) => typeof field === 'boolean',
    co2_rating: (field) => typeof field === 'string',
    is_eco_friendly: (field) => typeof field === 'boolean',
    brand: isObjectRecord,
    category: isObjectRecord,
    product_image: isObjectRecord,
    spec_unit: (field) => field === null || typeof field === 'string',
  });
}

function isPaginatedProductResponse(value) {
  return optionalFieldsMatch(value, {
    current_page: (field) => Number.isInteger(field),
    data: (field) => Array.isArray(field) && field.every(isProductResponse),
    from: (field) => field === null || Number.isInteger(field),
    last_page: (field) => Number.isInteger(field),
    per_page: (field) => Number.isInteger(field),
    to: (field) => field === null || Number.isInteger(field),
    total: (field) => Number.isInteger(field),
  });
}

test('GET /products returns a documented response shape', async ({ apiClient }) => {
  const response = await apiClient.getProducts();
  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(isPaginatedProductResponse(responseBody)).toBe(true);
});

test('GET /products supports page query parameter', async ({ apiClient }) => {
  const response = await apiClient.getProducts({ page: 2 });
  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(isPaginatedProductResponse(responseBody)).toBe(true);
  expect(responseBody.current_page).toBe(2);
});

test('GET /products supports sort query parameter', async ({ apiClient }) => {
  const response = await apiClient.getProducts({ sort: 'name,asc' });
  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(isPaginatedProductResponse(responseBody)).toBe(true);
  expect(responseBody.data.length).toBeGreaterThan(1);
});

test('GET /products/search returns matching products for Pliers', async ({ apiClient }) => {
  const response = await apiClient.searchProducts('Pliers');
  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(isPaginatedProductResponse(responseBody)).toBe(true);
  expect(responseBody.data.length).toBeGreaterThan(0);
  expect(responseBody.data.some((p) => p.name.includes('Pliers'))).toBe(true);
});

test('GET /products/search returns empty data for no-match query', async ({ apiClient }) => {
  const response = await apiClient.searchProducts('123');
  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(isPaginatedProductResponse(responseBody)).toBe(true);
  expect(responseBody.data).toHaveLength(0);
});

test('GET /products/{productId} returns documented product details', async ({ apiClient }) => {
  const listResponse = await apiClient.getProducts();
  expect(listResponse.status()).toBe(200);
  const listBody = await listResponse.json();
  const firstProductId = listBody.data[0]?.id;
  expect(typeof firstProductId).toBe('string');

  const detailResponse = await apiClient.getProduct(firstProductId);
  expect(detailResponse.status()).toBe(200);

  const product = await detailResponse.json();
  expect(isProductResponse(product)).toBe(true);
  expect(product.id).toBe(firstProductId);
});

test('GET /products/{productId}/specs returns specs array', async ({ apiClient }) => {
  const listResponse = await apiClient.getProducts();
  expect(listResponse.status()).toBe(200);
  const listBody = await listResponse.json();
  const firstProductId = listBody.data[0]?.id;
  expect(typeof firstProductId).toBe('string');

  const specsResponse = await apiClient.getProductSpecs(firstProductId);
  expect(specsResponse.status()).toBe(200);

  const specs = await specsResponse.json();
  expect(Array.isArray(specs)).toBe(true);
  for (const spec of specs) {
    expect(isObjectRecord(spec)).toBe(true);
  }
});
