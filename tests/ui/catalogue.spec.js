import { expect, test } from '../../src/fixtures/ui-test.js';

const HOME_SNAPSHOT = [
  ['Combination Pliers', '$14.15'],
  ['Pliers', '$12.01'],
  ['Bolt Cutters', '$48.41'],
  ['Long Nose Pliers', '$14.24'],
  ['Slip Joint Pliers', '$9.17'],
  ['Claw Hammer with Shock Reduction Grip', '$13.41'],
  ['Hammer', '$12.58'],
  ['Claw Hammer', '$11.48'],
  ['Thor Hammer', '$11.14'],
];

const CATEGORY_LINKS = [
  ['Hand Tools', '/category/hand-tools'],
  ['Power Tools', '/category/power-tools'],
  ['Other', '/category/other'],
  ['Special Tools', '/category/special-tools'],
  ['Rentals', '/rentals'],
];

test('Home Search returns matching product for Pliers', { tag: '@P1' }, async ({ homePage }) => {
  await homePage.goto();
  await homePage.waitForProductCards();
  await homePage.searchFor('Pliers');
  await expect(homePage.productHeading('Combination Pliers')).toBeVisible();
});

test('Home Search shows no-match copy for 123', { tag: '@P1' }, async ({ homePage }) => {
  await homePage.goto();
  await homePage.waitForProductCards();
  await homePage.searchFor('123');
  await expect(homePage.page.getByText("0 products found for '123'")).toBeVisible();
  await expect(homePage.page.getByText('There are no products found.', { exact: true })).toBeVisible();
});

test('Home exposes Search submit button', { tag: '@P1' }, async ({ homePage }) => {
  await homePage.goto();
  await expect(homePage.searchButton).toBeVisible();
});

test('Home displays recorded first-page product snapshot', { tag: '@P1' }, async ({ homePage }) => {
  await homePage.goto();
  await homePage.waitForProductCards();
  for (const [name, price] of HOME_SNAPSHOT) {
    await expect(homePage.productHeading(name)).toBeVisible();
    await expect(homePage.page.getByText(price, { exact: true }).first()).toBeVisible();
  }
});

test('Combination Pliers card navigates to product route', { tag: '@P1' }, async ({ homePage }) => {
  await homePage.goto();
  await homePage.openProductByName('Combination Pliers');
  await expect(homePage.page).toHaveURL(/\/product\/[A-Z0-9]+$/);
  await expect(homePage.page.getByRole('heading', { name: 'Combination Pliers', exact: true })).toBeVisible();
});

test('Categories menu links to all five recorded routes', { tag: '@P1' }, async ({ homePage }) => {
  await homePage.goto();
  await homePage.openCategories();
  for (const [label, href] of CATEGORY_LINKS) {
    await expect(homePage.categoryLink(label)).toHaveAttribute('href', href);
  }
});

test('Hand Tools category page displays Category: Hand Tools', { tag: '@P1' }, async ({ homePage }) => {
  await homePage.page.goto('/category/hand-tools');
  await expect(homePage.page.getByRole('heading', { name: 'Category: Hand Tools', exact: true })).toBeVisible();
});

test('Power Tools category page displays Category: Power Tools', { tag: '@P1' }, async ({ homePage }) => {
  await homePage.page.goto('/category/power-tools');
  await expect(homePage.page.getByRole('heading', { name: 'Category: Power Tools', exact: true })).toBeVisible();
});
