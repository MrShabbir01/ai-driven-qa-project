import { expect, test as base } from '@playwright/test';
import { requireToolshopBaseUrl } from '../config/environment.js';
import { ContactPage } from '../pages/contact-page.js';
import { HomePage } from '../pages/home-page.js';
import { LoginPage } from '../pages/login-page.js';
import { ProductPage } from '../pages/product-page.js';
import { RegistrationPage } from '../pages/registration-page.js';

export const test = base.extend({
  contactPage: async ({ page, baseURL }, use) => {
    requireToolshopBaseUrl({ TOOLSHOP_BASE_URL: baseURL });
    await use(new ContactPage(page));
  },
  homePage: async ({ page, baseURL }, use) => {
    requireToolshopBaseUrl({ TOOLSHOP_BASE_URL: baseURL });
    await use(new HomePage(page));
  },
  loginPage: async ({ page, baseURL }, use) => {
    requireToolshopBaseUrl({ TOOLSHOP_BASE_URL: baseURL });
    await use(new LoginPage(page));
  },
  productPage: async ({ page, baseURL }, use) => {
    requireToolshopBaseUrl({ TOOLSHOP_BASE_URL: baseURL });
    await use(new ProductPage(page));
  },
  registrationPage: async ({ page, baseURL }, use) => {
    requireToolshopBaseUrl({ TOOLSHOP_BASE_URL: baseURL });
    await use(new RegistrationPage(page));
  },
});

export { expect };
