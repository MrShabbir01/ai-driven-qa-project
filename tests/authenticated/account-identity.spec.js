import { expect, test } from '@playwright/test';
import {
  requireToolshopApiBaseUrl,
  requireToolshopCredentials,
  requireToolshopUserDisplayName,
} from '../../src/config/environment.js';
import { ToolshopApiClient } from '../../src/api/toolshop-api-client.js';

test.use({ trace: 'off', screenshot: 'off', video: 'off' });

test('Authenticated session belongs to the expected user in UI and GET /users/me', async ({
  page,
  playwright,
}) => {
  const expectedDisplayName = requireToolshopUserDisplayName();
  const credentials = requireToolshopCredentials();
  const apiBaseURL = requireToolshopApiBaseUrl();

  // 1. Verify UI authenticated session (from storage state)
  await page.goto('/account');
  await expect(page).toHaveURL(/\/account$/);
  await expect(
    page.getByRole('heading', { name: 'My account', exact: true }),
  ).toBeVisible();

  const headerSignInLink = page.getByRole('link', { name: 'Sign in', exact: true });
  await expect(headerSignInLink).toHaveCount(0);

  const accountMenuText = (
    await page.getByRole('button', { name: expectedDisplayName, exact: true }).textContent()
  )?.trim() ?? '';
  expect(accountMenuText === expectedDisplayName).toBe(true);

  // 2. Verify GET /users/me in memory (no PII, token, or body printed)
  const apiContext = await playwright.request.newContext({ baseURL: apiBaseURL });
  try {
    const apiClient = new ToolshopApiClient(apiContext);
    const loginResponse = await apiClient.loginCustomer(
      credentials.email,
      credentials.password,
    );
    expect(loginResponse.status()).toBe(200);

    const tokenBody = await loginResponse.json();
    expect(
      typeof tokenBody?.access_token === 'string' && tokenBody.access_token.length > 0,
    ).toBe(true);

    const meResponse = await apiClient.getCurrentUser(tokenBody.access_token);
    expect(meResponse.status()).toBe(200);

    const user = await meResponse.json();
    const apiDisplayName = `${user?.first_name ?? ''} ${user?.last_name ?? ''}`.trim();
    expect(apiDisplayName === expectedDisplayName).toBe(true);
  } finally {
    await apiContext.dispose();
  }
});
