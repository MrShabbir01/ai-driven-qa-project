import { DEFAULT_PAGE_READINESS_TIMEOUT_MS } from '../config/page-readiness.js';

export class HomePage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.getByRole('textbox', { name: 'Search' });
    this.searchButton = page.getByRole('button', {
      name: 'Search',
      exact: true,
    });
    this.searchResetButton = page.getByRole('button', {
      name: 'X',
      exact: true,
    });
    this.categoriesButton = page.getByRole('button', {
      name: 'Categories',
      exact: true,
    });
  }

  async goto(timeoutMs = DEFAULT_PAGE_READINESS_TIMEOUT_MS) {
    const response = await this.page.goto('/');
    await this.waitUntilReady(timeoutMs);
    return response;
  }

  waitUntilReady(timeoutMs = DEFAULT_PAGE_READINESS_TIMEOUT_MS) {
    return this.searchInput.waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async searchFor(query) {
    await this.searchInput.fill(query);
    await this.searchButton.click();
  }

  async openCategories() {
    await this.categoriesButton.click();
  }

  categoryLink(name) {
    return this.page.getByRole('link', { name, exact: true });
  }

  productHeading(name) {
    return this.page.getByRole('heading', { name, exact: true });
  }

  productCardLink(name) {
    return this.page.getByRole('link', { name: new RegExp(name) });
  }

  waitForProductCards(timeoutMs = DEFAULT_PAGE_READINESS_TIMEOUT_MS) {
    return this.page
      .locator('a[href^="/product/"]')
      .first()
      .waitFor({ state: 'visible', timeout: timeoutMs });
  }

  async openProductByName(name, timeoutMs = DEFAULT_PAGE_READINESS_TIMEOUT_MS) {
    await this.waitForProductCards(timeoutMs);
    await this.productCardLink(name).first().click();
  }
}
