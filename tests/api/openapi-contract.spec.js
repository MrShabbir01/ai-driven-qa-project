import { expect, test } from '@playwright/test';
import {
  loadOpenApiDocument,
  resolveLocalReference,
} from '../../src/api/openapi-contract.js';

function resolveSchema(document, schema) {
  return schema?.$ref ? resolveLocalReference(document, schema.$ref) : schema;
}

function hasBearerSecurity(operation) {
  return Boolean(
    operation?.security?.some((req) => Object.hasOwn(req, 'apiAuth')),
  );
}

test('OpenAPI documents POST /users/login contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/users/login']?.post;
  const reqSchema = resolveSchema(
    document,
    op?.requestBody?.content?.['application/json']?.schema,
  );
  const resProps =
    resolveSchema(document, op?.responses?.['200']?.content?.['application/json']?.schema)
      ?.properties ?? {};

  expect(op?.operationId).toBe('login-customer');
  expect(reqSchema?.required).toEqual(expect.arrayContaining(['email', 'password']));
  expect(resProps.access_token?.type).toBe('string');
  expect(resProps.token_type?.type).toBe('string');
  expect(resProps.expires_in?.type).toBe('number');
});

test('OpenAPI documents POST /users/register contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/users/register']?.post;
  const reqSchema = resolveSchema(
    document,
    op?.requestBody?.content?.['application/json']?.schema,
  );
  const resRef = op?.responses?.['201']?.content?.['application/json']?.schema?.$ref;

  expect(op?.operationId).toBe('storeUser');
  expect(reqSchema?.required).toEqual(
    expect.arrayContaining(['first_name', 'last_name', 'email', 'password']),
  );
  expect(resRef).toBe('#/components/schemas/UserResponse');
});

test('OpenAPI documents GET /users/me bearer contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/users/me']?.get;
  const resRef = op?.responses?.['200']?.content?.['application/json']?.schema?.$ref;

  expect(op?.operationId).toBe('get-current-customer-info');
  expect(hasBearerSecurity(op)).toBe(true);
  expect(resRef).toBe('#/components/schemas/UserResponse');
  expect(op?.responses?.['401']).toBeDefined();
});

test('OpenAPI documents GET /products query params and pagination', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/products']?.get;
  const queryParams = (op?.parameters ?? []).filter((p) => p.in === 'query');
  const queryNames = queryParams.map((p) => p.name);
  const resSchema = resolveSchema(
    document,
    op?.responses?.['200']?.content?.['application/json']?.schema,
  );
  const props = resSchema?.properties ?? {};

  expect(op?.operationId).toBe('getProducts');
  for (const name of ['by_brand', 'by_category', 'is_rental', 'between', 'sort', 'page']) {
    expect(queryNames).toContain(name);
    const param = queryParams.find((p) => p.name === name);
    expect(Boolean(param?.required)).toBe(false);
  }
  for (const prop of ['current_page', 'data', 'from', 'last_page', 'per_page', 'to', 'total']) {
    expect(props[prop]).toBeDefined();
  }
});

test('OpenAPI documents GET /products/search contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/products/search']?.get;
  const params = op?.parameters ?? [];
  const qParam = params.find((p) => p.name === 'q' && p.in === 'query');
  const pageParam = params.find((p) => p.name === 'page' && p.in === 'query');
  const resSchema = resolveSchema(
    document,
    op?.responses?.['200']?.content?.['application/json']?.schema,
  );
  const props = resSchema?.properties ?? {};

  expect(op?.operationId).toBe('searchProduct');
  expect(qParam?.required).toBe(true);
  expect(qParam?.schema?.type).toBe('string');
  expect(Boolean(pageParam?.required)).toBe(false);
  expect(pageParam?.schema?.type).toBe('integer');
  expect(resSchema?.title).toBe('PaginatedProductResponse');
  expect(props.data?.items?.$ref).toBe('#/components/schemas/ProductResponse');
  for (const prop of ['current_page', 'data', 'from', 'last_page', 'per_page', 'to', 'total']) {
    expect(props[prop]).toBeDefined();
  }
});

test('OpenAPI documents GET /products/{productId} contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/products/{productId}']?.get;
  const idParam = (op?.parameters ?? []).find(
    (p) => p.name === 'productId' && p.in === 'path',
  );
  const resSchema = op?.responses?.['200']?.content?.['application/json']?.schema;
  const resolved = resolveSchema(document, resSchema);
  const props = resolved?.properties ?? {};

  expect(op?.operationId).toBe('getProduct');
  expect(idParam?.required).toBe(true);
  expect(idParam?.schema?.type).toBe('string');
  expect(resSchema?.$ref).toBe('#/components/schemas/ProductResponse');
  for (const prop of ['id', 'name', 'description', 'price', 'in_stock', 'brand', 'category', 'product_image']) {
    expect(props[prop]).toBeDefined();
  }
});

test('OpenAPI documents GET /products/{productId}/specs contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/products/{productId}/specs']?.get;
  const idParam = (op?.parameters ?? []).find(
    (p) => p.name === 'productId' && p.in === 'path',
  );
  const resSchema = op?.responses?.['200']?.content?.['application/json']?.schema;
  const itemRef = resSchema?.items?.$ref;
  const itemSchema = resolveSchema(document, resSchema?.items);
  const props = itemSchema?.properties ?? {};

  expect(op?.operationId).toBe('getProductSpecs');
  expect(idParam?.required).toBe(true);
  expect(idParam?.schema?.type).toBe('string');
  expect(resSchema?.type).toBe('array');
  expect(itemRef).toBe('#/components/schemas/ProductSpecResponse');
  for (const prop of ['id', 'product_id', 'spec_name', 'spec_value', 'spec_unit']) {
    expect(props[prop]).toBeDefined();
  }
});

test('OpenAPI documents POST /carts contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/carts']?.post;
  const props =
    resolveSchema(document, op?.responses?.['201']?.content?.['application/json']?.schema)
      ?.properties ?? {};

  expect(op?.operationId).toBe('createCart');
  expect(props.id?.type).toBe('string');
});

test('OpenAPI documents POST /carts/{id} contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/carts/{id}']?.post;
  const idParam = (op?.parameters ?? []).find((p) => p.name === 'id' && p.in === 'path');
  const reqSchema = resolveSchema(
    document,
    op?.requestBody?.content?.['application/json']?.schema,
  );
  const resProps =
    resolveSchema(document, op?.responses?.['200']?.content?.['application/json']?.schema)
      ?.properties ?? {};

  expect(op?.operationId).toBe('addItem');
  expect(idParam?.required).toBe(true);
  expect(idParam?.schema?.type).toBe('string');
  expect(reqSchema?.required).toEqual(expect.arrayContaining(['product_id', 'quantity']));
  expect(reqSchema?.properties?.product_id?.type).toBe('string');
  expect(reqSchema?.properties?.quantity?.type).toBe('integer');
  expect(resProps.result?.type).toBe('string');
});

test('OpenAPI documents GET /carts/{cartId} contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/carts/{cartId}']?.get;
  const idParam = (op?.parameters ?? []).find(
    (p) => p.name === 'cartId' && p.in === 'path',
  );
  const resProps =
    resolveSchema(document, op?.responses?.['200']?.content?.['application/json']?.schema)
      ?.properties ?? {};

  expect(op?.operationId).toBe('getCart');
  expect(idParam?.required).toBe(true);
  expect(idParam?.schema?.type).toBe('string');
  expect(resProps.id?.type).toBe('string');
});

test('OpenAPI documents PUT /carts/{cartId}/product/quantity contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/carts/{cartId}/product/quantity']?.put;
  const idParam = (op?.parameters ?? []).find(
    (p) => p.name === 'cartId' && p.in === 'path',
  );
  const reqSchema = resolveSchema(
    document,
    op?.requestBody?.content?.['application/json']?.schema,
  );

  expect(op?.operationId).toBe('updateCartQuantity');
  expect(idParam?.required).toBe(true);
  expect(idParam?.schema?.type).toBe('string');
  expect(reqSchema?.required).toEqual(expect.arrayContaining(['product_id', 'quantity']));
  expect(reqSchema?.properties?.product_id?.type).toBe('string');
  expect(reqSchema?.properties?.quantity?.type).toBe('integer');
});

test('OpenAPI documents DELETE /carts/{cartId}/product/{productId} contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/carts/{cartId}/product/{productId}']?.delete;
  const cartIdParam = (op?.parameters ?? []).find(
    (p) => p.name === 'cartId' && p.in === 'path',
  );
  const productIdParam = (op?.parameters ?? []).find(
    (p) => p.name === 'productId' && p.in === 'path',
  );

  expect(op?.operationId).toBe('deleteProductFromCart');
  expect(cartIdParam?.required).toBe(true);
  expect(cartIdParam?.schema?.type).toBe('string');
  expect(productIdParam?.required).toBe(true);
  expect(productIdParam?.schema?.type).toBe('string');
  expect(op?.responses?.['204']).toBeDefined();
});

test('OpenAPI documents POST /favorites bearer contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/favorites']?.post;
  const reqProps =
    resolveSchema(document, op?.requestBody?.content?.['application/json']?.schema)
      ?.properties ?? {};
  const resProps =
    resolveSchema(document, op?.responses?.['200']?.content?.['application/json']?.schema)
      ?.properties ?? {};

  expect(op?.operationId).toBe('storeFavorite');
  expect(hasBearerSecurity(op)).toBe(true);
  expect(reqProps.product_id?.type).toBe('string');
  expect(resProps.product_id?.type).toBe('string');
  expect(resProps.user_id?.type).toBe('string');
  expect(resProps.id?.type).toBe('string');
  expect(op?.responses?.['401']).toBeDefined();
});

test('OpenAPI documents GET /invoices bearer contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/invoices']?.get;
  const pageParam = (op?.parameters ?? []).find(
    (p) => p.name === 'page' && p.in === 'query',
  );
  const resProps =
    resolveSchema(document, op?.responses?.['200']?.content?.['application/json']?.schema)
      ?.properties ?? {};

  expect(op?.operationId).toBe('getInvoices');
  expect(hasBearerSecurity(op)).toBe(true);
  expect(Boolean(pageParam?.required)).toBe(false);
  expect(pageParam?.schema?.type).toBe('integer');
  for (const prop of ['current_page', 'data', 'last_page', 'total']) {
    expect(resProps[prop]).toBeDefined();
  }
  expect(op?.responses?.['401']).toBeDefined();
});

test('OpenAPI documents POST /invoices/guest contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/invoices/guest']?.post;
  const rawReqSchema = op?.requestBody?.content?.['application/json']?.schema;
  const allOfParts = rawReqSchema?.allOf ?? [rawReqSchema];
  const mergedProps = {};
  const mergedRequired = [];

  for (const part of allOfParts) {
    const resolved = resolveSchema(document, part);
    Object.assign(mergedProps, resolved?.properties ?? {});
    mergedRequired.push(...(resolved?.required ?? []));
  }

  expect(op?.operationId).toBe('storeGuestInvoice');
  for (const field of [
    'billing_street',
    'billing_city',
    'billing_state',
    'billing_country',
    'billing_postal_code',
    'payment_method',
    'payment_details',
    'cart_id',
    'guest_email',
    'guest_first_name',
    'guest_last_name',
  ]) {
    expect(mergedProps[field]).toBeDefined();
  }
  expect(Array.isArray(mergedProps.payment_method?.enum)).toBe(true);
  expect(mergedRequired.length).toBeGreaterThanOrEqual(8);
  expect(op?.responses?.['200']?.content?.['application/json']?.schema?.$ref).toBe(
    '#/components/schemas/InvoiceResponse',
  );
});

test('OpenAPI documents GET /users/logout bearer contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/users/logout']?.get;
  const resProps =
    resolveSchema(document, op?.responses?.['200']?.content?.['application/json']?.schema)
      ?.properties ?? {};

  expect(op?.operationId).toBe('logOut');
  expect(hasBearerSecurity(op)).toBe(true);
  expect(resProps.message?.type).toBe('string');
  expect(resProps.message?.example).toBe('Successfully logged out');
  expect(op?.responses?.['401']).toBeDefined();
});

test('OpenAPI documents POST /messages contract', async () => {
  const document = await loadOpenApiDocument();
  const op = document.paths['/messages']?.post;
  const reqSchema = op?.requestBody?.content?.['application/json']?.schema;
  const resProps =
    resolveSchema(document, op?.responses?.['200']?.content?.['application/json']?.schema)
      ?.properties ?? {};

  expect(op?.operationId).toBe('sendMessage');
  expect(op?.requestBody?.required).toBe(true);
  expect(reqSchema?.$ref).toBe('#/components/schemas/ContactRequest');
  expect(resProps.success?.type).toBe('boolean');
  expect(op?.responses?.['404']).toBeDefined();
  expect(op?.responses?.['405']).toBeDefined();
});
