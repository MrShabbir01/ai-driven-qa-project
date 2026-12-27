import { expect, test as base } from '@playwright/test';
import { requireToolshopApiBaseUrl } from '../config/environment.js';
import { ToolshopApiClient } from '../api/toolshop-api-client.js';
import {
  combineLifecycleErrors,
  TestDataLifecycle,
} from '../api/test-data-lifecycle.js';

export const test = base.extend({
  dataLifecycle: async ({}, use, testInfo) => {
    const lifecycle = new TestDataLifecycle();
    let testError;

    try {
      await use(lifecycle);
    } catch (error) {
      testError = error;
    }

    let finalizationError;
    try {
      const unresolvedResources = lifecycle.finalize();
      if (unresolvedResources.length > 0) {
        testInfo.annotations.push({
          type: 'test-data-lifecycle',
          description:
            `${unresolvedResources.length} resource handle(s) remain unresolved; ` +
            'Phase 1 does not perform cleanup.',
        });
      }
    } catch (error) {
      finalizationError = error;
    }

    const fixtureError = combineLifecycleErrors(testError, finalizationError);
    if (fixtureError !== undefined) {
      throw fixtureError;
    }
  },
  apiClient: async ({ playwright }, use) => {
    const request = await playwright.request.newContext({
      baseURL: requireToolshopApiBaseUrl(),
    });

    try {
      await use(new ToolshopApiClient(request));
    } finally {
      await request.dispose();
    }
  },
});

export { expect };
