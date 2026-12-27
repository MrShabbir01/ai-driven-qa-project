import { DEFAULT_PAGE_READINESS_TIMEOUT_MS } from '../config/page-readiness.js';

export class ContactPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Contact', exact: true });
    this.subjectSelect = page.getByLabel('Subject');
    this.messageInput = page.getByLabel('Message');
    this.sendButton = page.getByRole('button', { name: 'Send', exact: true });
  }

  async goto(timeoutMs = DEFAULT_PAGE_READINESS_TIMEOUT_MS) {
    const response = await this.page.goto('/contact');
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
