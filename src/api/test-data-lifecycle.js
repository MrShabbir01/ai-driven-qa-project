function requireResourceDescriptor(resource) {
  if (!resource || typeof resource !== 'object' || Array.isArray(resource)) {
    throw new TypeError('A resource descriptor is required.');
  }

  const { resourceType, resourceId } = resource;
  if (typeof resourceType !== 'string' || resourceType.trim() === '') {
    throw new TypeError('resourceType must be a non-empty string.');
  }

  if (typeof resourceId !== 'string' || resourceId.trim() === '') {
    throw new TypeError('resourceId must be a non-empty string.');
  }

  return { resourceType, resourceId };
}

function resourceKey({ resourceType, resourceId }) {
  return JSON.stringify([resourceType, resourceId]);
}

export function combineLifecycleErrors(primaryError, finalizationError) {
  if (primaryError === undefined) {
    return finalizationError;
  }

  if (finalizationError === undefined) {
    return primaryError;
  }

  return new AggregateError(
    [primaryError, finalizationError],
    'The test and its lifecycle finalization both failed.',
    { cause: primaryError },
  );
}

/**
 * Tracks handles registered by one test instance without performing API work.
 */
export class TestDataLifecycle {
  #resources = new Map();
  #finalizedResources;

  /**
   * Records a resource that the caller asserts was created by this test.
   * This is local test-instance provenance only; remote existence, account
   * association, and server-side ownership are not verified.
   */
  trackCreatedResource(resource) {
    if (this.#finalizedResources) {
      throw new Error('Cannot track resources after lifecycle finalization.');
    }

    const descriptor = requireResourceDescriptor(resource);
    const key = resourceKey(descriptor);
    if (this.#resources.has(key)) {
      throw new Error('This resource is already tracked by the current test.');
    }

    const trackedResource = Object.freeze({
      ...descriptor,
      provenance: 'registered-by-current-test-instance',
      serverOwnership: 'unverified',
    });
    this.#resources.set(key, trackedResource);
    return trackedResource;
  }

  /**
   * Reports whether this registry instance has the supplied resource descriptor.
   */
  wasTrackedByCurrentTest(resource) {
    const descriptor = requireResourceDescriptor(resource);
    return this.#resources.has(resourceKey(descriptor));
  }

  /** Returns an immutable snapshot of locally tracked resource handles. */
  getTrackedResources() {
    return Object.freeze([...this.#resources.values()]);
  }

  /**
   * Closes local tracking and returns unresolved handles; it performs no cleanup.
   */
  finalize() {
    this.#finalizedResources ??= this.getTrackedResources();
    return this.#finalizedResources;
  }
}
