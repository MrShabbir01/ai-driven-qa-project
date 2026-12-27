import { expect, test } from '../../src/fixtures/ui-test.js';

test('Contact page displays Contact heading', { tag: '@P1' }, async ({ contactPage }) => {
  await contactPage.goto();
  await expect(contactPage.page).toHaveURL(/\/contact$/);
  await expect(contactPage.heading).toBeVisible();
});

test('Contact Subject dropdown defaults to Select a subject *', { tag: '@P1' }, async ({ contactPage }) => {
  await contactPage.goto();
  await expect(contactPage.subjectSelect).toBeVisible();
  await expect(contactPage.subjectSelect.locator('option').first()).toHaveText('Select a subject *');
});

test('Contact rejects empty Subject submission', { tag: '@P1' }, async ({ contactPage }) => {
  await contactPage.goto();
  await contactPage.sendButton.click();
  await expect(contactPage.validationMessage('Subject is required')).toBeVisible();
});

test('Contact exposes required Message * textarea', { tag: '@P1' }, async ({ contactPage }) => {
  await contactPage.goto();
  await expect(contactPage.messageInput).toBeVisible();
});

test('Contact rejects empty Message submission', { tag: '@P1' }, async ({ contactPage }) => {
  await contactPage.goto();
  await contactPage.sendButton.click();
  await expect(contactPage.validationMessage('Message is required')).toBeVisible();
});

test('Contact exposes Send submit button', { tag: '@P1' }, async ({ contactPage }) => {
  await contactPage.goto();
  await expect(contactPage.sendButton).toBeVisible();
});
