import { expect, test } from '../../src/fixtures/ui-test.js';

test('Login page displays Login heading at /auth/login', { tag: '@P1' }, async ({ loginPage }) => {
  await loginPage.goto();
  await expect(loginPage.page).toHaveURL(/\/auth\/login$/);
  await expect(loginPage.heading).toBeVisible();
});

test('Login rejects empty email with Email is required', { tag: '@P1' }, async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.submitButton.click();
  await expect(loginPage.validationMessage('Email is required')).toBeVisible();
});

test('Login rejects empty password with Password is required', { tag: '@P1' }, async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.submitButton.click();
  await expect(loginPage.validationMessage('Password is required')).toBeVisible();
});

test('Login Register your account link navigates to /auth/register', { tag: '@P1' }, async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.registerLink.click();
  await expect(loginPage.page).toHaveURL(/\/auth\/register$/);
});

test('Registration page displays Customer registration heading', { tag: '@P1' }, async ({ registrationPage }) => {
  await registrationPage.goto();
  await expect(registrationPage.page).toHaveURL(/\/auth\/register$/);
  await expect(registrationPage.heading).toBeVisible();
});

test('Registration rejects empty First name', { tag: '@P1' }, async ({ registrationPage }) => {
  await registrationPage.goto();
  await registrationPage.submitButton.click();
  await expect(registrationPage.validationMessage('First name is required')).toBeVisible();
});

test('Registration rejects empty Last name', { tag: '@P1' }, async ({ registrationPage }) => {
  await registrationPage.goto();
  await registrationPage.submitButton.click();
  await expect(registrationPage.validationMessage('Last name is required')).toBeVisible();
});

test('Registration rejects empty Date of Birth with both required messages', { tag: '@P1' }, async ({ registrationPage }) => {
  await registrationPage.goto();
  await registrationPage.submitButton.click();
  await expect(registrationPage.validationMessage('Please enter a valid date in YYYY-MM-DD format.')).toBeVisible();
  await expect(registrationPage.validationMessage('Date of Birth is required')).toBeVisible();
});

test('Registration rejects empty Country', { tag: '@P1' }, async ({ registrationPage }) => {
  await registrationPage.goto();
  await registrationPage.submitButton.click();
  await expect(registrationPage.validationMessage('Country is required')).toBeVisible();
});

test('Registration rejects empty Postal code', { tag: '@P1' }, async ({ registrationPage }) => {
  await registrationPage.goto();
  await registrationPage.submitButton.click();
  await expect(registrationPage.validationMessage('Postcode is required')).toBeVisible();
});

test('Registration rejects empty House number', { tag: '@P1' }, async ({ registrationPage }) => {
  await registrationPage.goto();
  await registrationPage.submitButton.click();
  await expect(registrationPage.validationMessage('House number is required')).toBeVisible();
});

test('Registration rejects empty Street', { tag: '@P1' }, async ({ registrationPage }) => {
  await registrationPage.goto();
  await registrationPage.submitButton.click();
  await expect(registrationPage.validationMessage('Street is required')).toBeVisible();
});

test('Registration rejects empty City', { tag: '@P1' }, async ({ registrationPage }) => {
  await registrationPage.goto();
  await registrationPage.submitButton.click();
  await expect(registrationPage.validationMessage('City is required')).toBeVisible();
});

test('Registration rejects empty State', { tag: '@P1' }, async ({ registrationPage }) => {
  await registrationPage.goto();
  await registrationPage.submitButton.click();
  await expect(registrationPage.validationMessage('State is required')).toBeVisible();
});

test('Registration rejects empty Phone with period', { tag: '@P1' }, async ({ registrationPage }) => {
  await registrationPage.goto();
  await registrationPage.submitButton.click();
  await expect(registrationPage.validationMessage('Phone is required.')).toBeVisible();
});

test('Registration rejects empty Email address', { tag: '@P1' }, async ({ registrationPage }) => {
  await registrationPage.goto();
  await registrationPage.submitButton.click();
  await expect(registrationPage.validationMessage('Email is required')).toBeVisible();
});

test('Registration displays recorded empty Password messages', { tag: '@P1' }, async ({ registrationPage }) => {
  await registrationPage.goto();
  await registrationPage.submitButton.click();
  await expect(registrationPage.validationMessage('Password is required')).toBeVisible();
  await expect(registrationPage.validationMessage('Password must be minimal 6 characters long.')).toBeVisible();
  await expect(registrationPage.validationMessage('Password can not include invalid characters.')).toBeVisible();
});

test('Registration page exposes Register submit button', { tag: '@P1' }, async ({ registrationPage }) => {
  await registrationPage.goto();
  await expect(registrationPage.submitButton).toBeVisible();
});

test('Login rejects synthetic invalid credentials', { tag: '@P1' }, async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.emailInput.fill('synthetic-invalid-user@example.invalid');
  await loginPage.passwordInput.fill('SyntheticWrongPass!123');
  await loginPage.submitButton.click();
  await expect(loginPage.validationMessage('Invalid email or password')).toBeVisible();
  await expect(loginPage.page).toHaveURL(/\/auth\/login$/);
});
