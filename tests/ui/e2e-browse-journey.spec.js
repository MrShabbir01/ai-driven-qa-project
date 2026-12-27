import { expect, test } from '../../src/fixtures/ui-test.js';

test(
  'Guest searches, resets, opens Combination Pliers, checks details and quantity',
  { tag: '@P1' },
  async ({ homePage, productPage }) => {
    await test.step('Load Home catalogue and search no-match term', async () => {
      await homePage.goto();
      await homePage.waitForProductCards();
      await homePage.searchFor('123');
      await expect(homePage.page.getByText("0 products found for '123'")).toBeVisible();
      await expect(homePage.page.getByText('There are no products found.', { exact: true })).toBeVisible();
    });

    await test.step('Reset search and find Combination Pliers', async () => {
      await homePage.searchResetButton.click();
      await expect(homePage.searchInput).toHaveValue('');
      await homePage.searchFor('Pliers');
      await expect(homePage.productHeading('Combination Pliers')).toBeVisible();
    });

    await test.step('Open Combination Pliers and verify product details', async () => {
      await homePage.openProductByName('Combination Pliers');
      await productPage.waitUntilReady();
      await expect(homePage.page).toHaveURL(/\/product\/[A-Z0-9]+$/);
      await expect(productPage.heading).toBeVisible();
      await expect(productPage.brandBadge).toBeVisible();
      await expect(productPage.price).toBeVisible();
      await expect(productPage.specificationsHeading).toBeVisible();
      await expect(productPage.relatedProductHeading('Pliers')).toBeVisible();
    });

    await test.step('Verify client-side quantity increment and decrement without adding to cart', async () => {
      await expect(productPage.quantityInput).toHaveValue('1');
      await productPage.increaseQuantityButton.click();
      await expect(productPage.quantityInput).toHaveValue('2');
      await productPage.decreaseQuantityButton.click();
      await expect(productPage.quantityInput).toHaveValue('1');
    });
  },
);
