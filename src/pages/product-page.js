import { DEFAULT_PAGE_READINESS_TIMEOUT_MS } from '../config/page-readiness.js';

const COMBINATION_PLIERS_ROUTE = '/product/01MAS04BQC4XSCRW5ZF7W2VGVC';

export class ProductPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', {
      name: 'Combination Pliers',
      exact: true,
    });
    this.categoryBadge = page.getByLabel('category', { exact: true });
    this.brandBadge = page.getByText('ForgeFlex Tools', { exact: true });
    this.price = page.getByText('$14.15', { exact: true });
    this.quantityInput = page.getByLabel('Quantity', { exact: true });
    this.decreaseQuantityButton = page.getByRole('button', {
      name: 'Decrease quantity',
      exact: true,
    });
    this.increaseQuantityButton = page.getByRole('button', {
      name: 'Increase quantity',
      exact: true,
    });
    this.productImage = page.getByRole('img', {
      name: 'Combination Pliers',
      exact: true,
    });
    this.specificationsHeading = page.getByRole('heading', {
      name: 'Specifications',
      exact: true,
    });
  }

  async goto(timeoutMs = DEFAULT_PAGE_READINESS_TIMEOUT_MS) {
    const response = await this.page.goto(COMBINATION_PLIERS_ROUTE);
    await this.waitUntilReady(timeoutMs);
    return response;
  }

  waitUntilReady(timeoutMs = DEFAULT_PAGE_READINESS_TIMEOUT_MS) {
    return this.heading.waitFor({ state: 'visible', timeout: timeoutMs });
  }

  visibleText(text) {
    return this.page.getByText(text, { exact: true });
  }

  relatedProductHeading(name) {
    return this.page.getByRole('heading', { name, exact: true });
  }
}
