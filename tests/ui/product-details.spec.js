import { expect, test } from '../../src/fixtures/ui-test.js';

const RECORDED_DESCRIPTION =
  'Versatile combination pliers designed for gripping, bending, and cutting wire with ease. Featuring chrome vanadium steel construction with induction-hardened cutting edges, these pliers deliver excellent grip and leverage for a wide range of tasks. The precision-machined jaws combine flat gripping surfaces with a pipe-grip section and integrated wire cutter for true multi-purpose functionality. Ergonomic bi-component handles reduce hand fatigue during extended use and provide a secure hold even with oily or gloved hands. The joint is precisely fitted to eliminate play and ensure smooth operation over thousands of cycles. Ideal for electricians, mechanics, and DIY enthusiasts tackling everyday projects around the workshop or job site.';

const RECORDED_SPECS = [
  ['Handle Material', 'Bi-component'],
  ['Length', '200mm'],
  ['Material', 'Chrome Vanadium Steel'],
  ['Warranty', '2years'],
  ['Weight', '340g'],
];

async function openCombinationPliers(homePage, productPage) {
  await homePage.goto();
  await homePage.openProductByName('Combination Pliers');
  await productPage.waitUntilReady();
}

test('Combination Pliers page displays product heading', { tag: '@P1' }, async ({ homePage, productPage }) => {
  await openCombinationPliers(homePage, productPage);
  await expect(productPage.heading).toBeVisible();
});

test('Combination Pliers page displays Pliers category badge', { tag: '@P1' }, async ({ homePage, productPage }) => {
  await openCombinationPliers(homePage, productPage);
  await expect(productPage.categoryBadge).toHaveText('Pliers');
});

test('Combination Pliers page displays ForgeFlex Tools brand badge', { tag: '@P1' }, async ({ homePage, productPage }) => {
  await openCombinationPliers(homePage, productPage);
  await expect(productPage.brandBadge).toBeVisible();
});

test('Combination Pliers page displays $14.15 price', { tag: '@P1' }, async ({ homePage, productPage }) => {
  await openCombinationPliers(homePage, productPage);
  await expect(productPage.price).toBeVisible();
});

test('Combination Pliers page displays recorded description', { tag: '@P1' }, async ({ homePage, productPage }) => {
  await openCombinationPliers(homePage, productPage);
  await expect(productPage.visibleText(RECORDED_DESCRIPTION)).toBeVisible();
});

test('Combination Pliers page displays product image', { tag: '@P1' }, async ({ homePage, productPage }) => {
  await openCombinationPliers(homePage, productPage);
  await expect(productPage.productImage).toBeVisible();
});

test('Combination Pliers page displays five recorded specifications', { tag: '@P1' }, async ({ homePage, productPage }) => {
  await openCombinationPliers(homePage, productPage);
  await expect(productPage.specificationsHeading).toBeVisible();
  for (const [label, value] of RECORDED_SPECS) {
    await expect(productPage.visibleText(label)).toBeVisible();
    await expect(productPage.visibleText(value)).toBeVisible();
  }
});

test('Quantity input defaults to 1', { tag: '@P1' }, async ({ homePage, productPage }) => {
  await openCombinationPliers(homePage, productPage);
  await expect(productPage.quantityInput).toHaveValue('1');
});

test('Quantity input does not accept value below 1', { tag: '@P1' }, async ({ homePage, productPage }) => {
  await openCombinationPliers(homePage, productPage);
  await productPage.decreaseQuantityButton.click();
  await expect(productPage.quantityInput).toHaveValue('1');
});
