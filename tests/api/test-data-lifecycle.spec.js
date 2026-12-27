import { expect, test } from '../../src/fixtures/api-test.js';
import {
  combineLifecycleErrors,
  TestDataLifecycle,
} from '../../src/api/test-data-lifecycle.js';

test('the lifecycle fixture works without the API base URL or API client', async ({
  dataLifecycle,
}) => {
  expect(dataLifecycle.getTrackedResources()).toEqual([]);
});

test('tracked resources identify local provenance and leave server ownership unverified', () => {
  const lifecycle = new TestDataLifecycle();
  const resource = lifecycle.trackCreatedResource({
    resourceType: 'cart',
    resourceId: 'local-test-id',
  });

  expect(resource).toEqual({
    resourceType: 'cart',
    resourceId: 'local-test-id',
    provenance: 'registered-by-current-test-instance',
    serverOwnership: 'unverified',
  });
  expect(lifecycle.wasTrackedByCurrentTest(resource)).toBe(true);
});

test('a resource tracked in one test instance is not tracked in another', () => {
  const firstLifecycle = new TestDataLifecycle();
  const secondLifecycle = new TestDataLifecycle();
  const resource = {
    resourceType: 'cart',
    resourceId: 'local-test-id',
  };

  firstLifecycle.trackCreatedResource(resource);

  expect(firstLifecycle.wasTrackedByCurrentTest(resource)).toBe(true);
  expect(secondLifecycle.wasTrackedByCurrentTest(resource)).toBe(false);
});

test('resource registration rejects invalid and duplicate descriptors', () => {
  const lifecycle = new TestDataLifecycle();

  expect(() => lifecycle.trackCreatedResource(null)).toThrow(TypeError);
  expect(() =>
    lifecycle.trackCreatedResource({
      resourceType: 'cart',
      resourceId: ' ',
    }),
  ).toThrow('resourceId must be a non-empty string.');

  const resource = { resourceType: 'cart', resourceId: 'local-test-id' };
  lifecycle.trackCreatedResource(resource);
  expect(() => lifecycle.trackCreatedResource(resource)).toThrow(
    'This resource is already tracked by the current test.',
  );
});

test('finalization retains unresolved handles and rejects later registration', () => {
  const lifecycle = new TestDataLifecycle();
  const resource = {
    resourceType: 'cart',
    resourceId: 'local-test-id',
  };
  lifecycle.trackCreatedResource(resource);

  const finalizedResources = lifecycle.finalize();

  expect(finalizedResources).toHaveLength(1);
  expect(finalizedResources[0].serverOwnership).toBe('unverified');
  expect(lifecycle.finalize()).toBe(finalizedResources);
  expect(() => lifecycle.trackCreatedResource({
    resourceType: 'cart',
    resourceId: 'another-local-test-id',
  })).toThrow('Cannot track resources after lifecycle finalization.');
});

test('the error combiner retains synthetic test and finalization failures', () => {
  const testError = new Error('synthetic test failure');
  const finalizationError = new Error('synthetic finalization failure');
  const combinedError = combineLifecycleErrors(testError, finalizationError);

  expect(combinedError).toBeInstanceOf(AggregateError);
  expect(combinedError.errors).toEqual([testError, finalizationError]);
  expect(combinedError.cause).toBe(testError);
  expect(combineLifecycleErrors(testError, undefined)).toBe(testError);
});
