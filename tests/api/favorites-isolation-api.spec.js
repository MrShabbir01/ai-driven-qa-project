import { expect, test } from '@playwright/test';
import {
  requireToolshopApiBaseUrl,
  requireToolshopCredentials,
  requireToolshopSecondaryCredentials,
} from '../../src/config/environment.js';
import { ToolshopApiClient } from '../../src/api/toolshop-api-client.js';

test.use({ trace: 'off', screenshot: 'off', video: 'off' });

async function authenticateAccount(client, credentials, accountLabel) {
  const loginResponse = await client.loginCustomer(
    credentials.email,
    credentials.password,
  );
  if (loginResponse.status() !== 200) {
    throw new Error(
      `${accountLabel} login failed with HTTP ${loginResponse.status()}.`,
    );
  }

  const tokenBody = await loginResponse.json();
  expect(
    typeof tokenBody?.access_token === 'string' && tokenBody.access_token.length > 0,
  ).toBe(true);
  return tokenBody.access_token;
}

/**
 * Supplemental read-only verification of account-specific GET /favorites
 * collections for two distinct accounts (non-SRS; OpenAPI getFavorites).
 *
 * Limitation: Account 2 has an empty favorites collection by design, so this
 * test verifies per-account collection scoping only. It does NOT verify
 * cross-account individual-resource isolation on GET /favorites/{favoriteId}.
 */
test(
  '[supplemental] Two accounts receive their own favorites collection state',
  async ({ playwright }, testInfo) => {
    const baseURL = requireToolshopApiBaseUrl();
    const account1Creds = requireToolshopCredentials();
    const account2Creds = requireToolshopSecondaryCredentials();

    const ctx1 = await playwright.request.newContext({ baseURL });
    const ctx2 = await playwright.request.newContext({ baseURL });

    try {
      const client1 = new ToolshopApiClient(ctx1);
      const client2 = new ToolshopApiClient(ctx2);

      const token1 = await authenticateAccount(client1, account1Creds, 'Account 1');
      const token2 = await authenticateAccount(client2, account2Creds, 'Account 2');

      // Retrieve user IDs in memory (never printed or logged)
      const me1Res = await client1.getCurrentUser(token1);
      const me2Res = await client2.getCurrentUser(token2);
      expect(me1Res.status()).toBe(200);
      expect(me2Res.status()).toBe(200);

      const user1 = await me1Res.json();
      const user2 = await me2Res.json();
      const distinctAccounts =
        typeof user1?.id === 'string' &&
        user1.id.length > 0 &&
        typeof user2?.id === 'string' &&
        user2.id.length > 0 &&
        user1.id !== user2.id;
      expect(distinctAccounts).toBe(true);

      // Retrieve each account's favorites collection (GET only; no mutations)
      const fav1ListRes = await client1.getFavorites(token1);
      const fav2ListRes = await client2.getFavorites(token2);
      expect(fav1ListRes.status()).toBe(200);
      expect(fav2ListRes.status()).toBe(200);

      const fav1List = await fav1ListRes.json();
      const fav2List = await fav2ListRes.json();

      // Account 1 must have a non-empty favorites collection scoped to Account 1
      expect(Array.isArray(fav1List) && fav1List.length > 0).toBe(true);
      const allFav1OwnedByUser1 = fav1List.every(
        (item) =>
          typeof item?.id === 'string' &&
          item.id.length > 0 &&
          item.user_id === user1.id,
      );
      expect(allFav1OwnedByUser1).toBe(true);

      // Account 2 must have an empty favorites collection (not a defect)
      expect(Array.isArray(fav2List)).toBe(true);
      expect(fav2List).toHaveLength(0);

      testInfo.annotations.push({
        type: 'favorites-collection-scope',
        description:
          `Verified account-specific GET /favorites collections only ` +
          `(account1 count=${fav1List.length}, account2 count=${fav2List.length}). ` +
          'Does not prove cross-account individual-resource isolation.',
      });
    } finally {
      await ctx1.dispose();
      await ctx2.dispose();
    }
  },
);
