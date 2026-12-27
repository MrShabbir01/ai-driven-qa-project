import { DEFAULT_PAGE_READINESS_TIMEOUT_MS } from '../config/page-readiness.js';

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Login', exact: true });
    this.emailInput = page.getByPlaceholder('Your email');
    this.passwordInput = page.getByPlaceholder('Your password');
    this.submitButton = page.getByRole('button', { name: 'Login', exact: true });
    this.registerLink = page.getByRole('link', {
      name: 'Register your account',
      exact: true,
    });
    this.forgotPasswordLink = page.getByRole('link', {
      name: 'Forgot your Password?',
      exact: true,
    });
  }

  async goto(timeoutMs = DEFAULT_PAGE_READINESS_TIMEOUT_MS) {
    const response = await this.page.goto('/auth/login');
    await this.waitUntilReady(timeoutMs);
    return response;
  }

  waitUntilReady(timeoutMs = DEFAULT_PAGE_READINESS_TIMEOUT_MS) {
    return this.heading.waitFor({ state: 'visible', timeout: timeoutMs });
  }

  validationMessage(message) {
    return this.page.getByText(message, { exact: true });
  }
}
