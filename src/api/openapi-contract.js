import { readFile } from 'node:fs/promises';

const OPENAPI_DOCUMENT_URL = new URL(
  '../../docs/evidence/openapi.json',
  import.meta.url,
);

export async function loadOpenApiDocument() {
  const contents = await readFile(OPENAPI_DOCUMENT_URL, 'utf8');

  try {
    return JSON.parse(contents);
  } catch (error) {
    throw new Error('The checked-in OpenAPI document is not valid JSON.', {
      cause: error,
    });
  }
}

export function resolveLocalReference(document, reference) {
  if (reference === '#') {
    return document;
  }

  if (typeof reference !== 'string' || !reference.startsWith('#/')) {
    throw new Error('Only local OpenAPI JSON Pointer references are supported.');
  }

  let pointer;
  try {
    pointer = decodeURIComponent(reference.slice(2));
  } catch (error) {
    throw new Error(`Invalid local OpenAPI reference: ${reference}`, {
      cause: error,
    });
  }

  const tokens = pointer
    .split('/')
    .map((token) => token.replace(/~1/g, '/').replace(/~0/g, '~'));

  let value = document;
  for (const token of tokens) {
    if (
      value === null ||
      typeof value !== 'object' ||
      !Object.hasOwn(value, token)
    ) {
      throw new Error(`Unresolved local OpenAPI reference: ${reference}`);
    }

    value = value[token];
  }

  return value;
}
