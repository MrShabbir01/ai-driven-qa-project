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
    this.quantityInput = page.getByLabel('Quantity');
    this.specificationsHeading = page.getByRole('heading', {
      name: 'Specifications',
      exact: true,
    });
  }

  goto() {
    return this.page.goto(COMBINATION_PLIERS_ROUTE);
  }

  waitUntilReady(timeoutMs = DEFAULT_PAGE_READINESS_TIMEOUT_MS) {
    return this.heading.waitFor({ state: 'visible', timeout: timeoutMs });
  }

  visibleText(text) {
    return this.page.getByText(text, { exact: true });
  }
}
