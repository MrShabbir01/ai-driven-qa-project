import { expect, test } from '../../src/fixtures/api-test.js';

test('GET /invoices without bearer token returns 401', async ({ apiClient }) => {
  const response = await apiClient.getInvoicesWithoutAuth();
  expect(response.status()).toBe(401);
});

test('GET /users/logout without bearer token returns 401', async ({ apiClient }) => {
  const response = await apiClient.logoutWithoutAuth();
  expect(response.status()).toBe(401);
});

test('[supplemental] GET /brands returns a documented list response', async ({ apiClient }) => {
  const response = await apiClient.getBrands();
  expect(response.status()).toBe(200);

  const brands = await response.json();
  expect(Array.isArray(brands)).toBe(true);
  expect(brands.length).toBeGreaterThan(0);
  for (const brand of brands) {
    expect(typeof brand.id).toBe('string');
    expect(typeof brand.name).toBe('string');
  }
});
