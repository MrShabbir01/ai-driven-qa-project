import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '../../src/fixtures/ui-test.js';

async function assertNoSeriousOrCriticalViolations(page, testInfo) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();

  const blockingViolations = results.violations.filter((v) =>
    ['serious', 'critical'].includes(v.impact),
  );

  if (blockingViolations.length > 0) {
    testInfo.annotations.push({
      type: 'axe-blocking-violations',
      description: blockingViolations
        .map((v) => `${v.id} (${v.impact}, ${v.nodes.length} node(s))`)
        .join('; '),
    });
  }

  expect(blockingViolations).toEqual([]);
}

test('Home page has no serious or critical axe violations', async ({ homePage }, testInfo) => {
  await homePage.goto();
  await homePage.waitForProductCards();
  await assertNoSeriousOrCriticalViolations(homePage.page, testInfo);
});

test('Login page has no serious or critical axe violations', async ({ loginPage }, testInfo) => {
  await loginPage.goto();
  await assertNoSeriousOrCriticalViolations(loginPage.page, testInfo);
});

test('Registration page has no serious or critical axe violations', async ({ registrationPage }, testInfo) => {
  await registrationPage.goto();
  await assertNoSeriousOrCriticalViolations(registrationPage.page, testInfo);
});

test('Combination Pliers page has no serious or critical axe violations', async ({ homePage, productPage }, testInfo) => {
  await homePage.goto();
  await homePage.openProductByName('Combination Pliers');
  await productPage.waitUntilReady();
  await assertNoSeriousOrCriticalViolations(productPage.page, testInfo);
});

test('Contact page has no serious or critical axe violations', async ({ contactPage }, testInfo) => {
  await contactPage.goto();
  await assertNoSeriousOrCriticalViolations(contactPage.page, testInfo);
});
