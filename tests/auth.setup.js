import { mkdir, rm } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import { requireToolshopCredentials } from '../src/config/environment.js';
import { LoginPage } from '../src/pages/login-page.js';

const storageStatePath = fileURLToPath(
  new URL('../playwright/.auth/toolshop-user.json', import.meta.url),
);

test('authenticate Toolshop test account through the UI', async ({ page }) => {
  await rm(storageStatePath, { force: true });

  try {
    const { email, password } = requireToolshopCredentials();
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.emailInput.fill(email);
    await loginPage.passwordInput.fill(password);
    await loginPage.submitButton.click();

    await expect.poll(() => new URL(page.url()).pathname).toBe('/account');
    await expect(
      page.getByRole('heading', { name: 'My account', exact: true }),
    ).toBeVisible();

    await mkdir(dirname(storageStatePath), { recursive: true });
    await page.context().storageState({ path: storageStatePath });
  } catch (error) {
    await rm(storageStatePath, { force: true });
    throw error;
  }
});
