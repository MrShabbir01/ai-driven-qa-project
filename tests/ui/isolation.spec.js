import { expect, test } from '@playwright/test';
import { requireToolshopBaseUrl } from '../../src/config/environment.js';
import { HomePage } from '../../src/pages/home-page.js';
import { LoginPage } from '../../src/pages/login-page.js';

test('Separate browser contexts do not leak search or login form input', async ({ browser }) => {
  const baseURL = requireToolshopBaseUrl();
  const contextA = await browser.newContext({ baseURL });
  const contextB = await browser.newContext({ baseURL });

  try {
    const pageA = await contextA.newPage();
    const homeA = new HomePage(pageA);
    await homeA.goto();
    await homeA.searchInput.fill('Pliers');

    const loginA = new LoginPage(pageA);
    await loginA.goto();
    await loginA.emailInput.fill('context-a@example.invalid');

    const pageB = await contextB.newPage();
    const homeB = new HomePage(pageB);
    await homeB.goto();
    await expect(homeB.searchInput).toHaveValue('');

    const loginB = new LoginPage(pageB);
    await loginB.goto();
    await expect(loginB.emailInput).toHaveValue('');
  } finally {
    await contextA.close();
    await contextB.close();
  }
});
