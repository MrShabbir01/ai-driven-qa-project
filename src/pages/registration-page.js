import { DEFAULT_PAGE_READINESS_TIMEOUT_MS } from '../config/page-readiness.js';

export class RegistrationPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', {
      name: 'Customer registration',
      exact: true,
    });
    this.firstNameInput = page.getByLabel('First name');
    this.lastNameInput = page.getByLabel('Last name');
    this.dateOfBirthInput = page.getByLabel('Date of Birth *', { exact: true });
    this.countryInput = page.getByLabel('Country');
    this.postalCodeInput = page.getByLabel('Postal code');
    this.houseNumberInput = page.getByLabel('House number');
    this.streetInput = page.getByLabel('Street');
    this.cityInput = page.getByLabel('City');
    this.stateInput = page.getByLabel('State');
    this.phoneInput = page.getByLabel('Phone');
    this.emailInput = page.getByLabel('Email address');
    this.passwordInput = page.getByLabel('Password');
    this.submitButton = page.getByRole('button', {
      name: 'Register',
      exact: true,
    });
  }

  async goto(timeoutMs = DEFAULT_PAGE_READINESS_TIMEOUT_MS) {
    const response = await this.page.goto('/auth/register');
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
