function requirePathSegment(value, name) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new TypeError(`${name} must be a non-empty string.`);
  }

  return encodeURIComponent(value);
}

function requireNonEmptyString(value, name) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new TypeError(`${name} must be a non-empty string.`);
  }

  return value;
}

export class ToolshopApiClient {
  #request;

  constructor(request) {
    if (
      !request ||
      typeof request.get !== 'function' ||
      typeof request.post !== 'function'
    ) {
      throw new TypeError(
        'A Playwright APIRequestContext with get() and post() methods is required.',
      );
    }

    this.#request = request;
  }

  getCurrentUser(accessToken) {
    if (typeof accessToken !== 'string' || accessToken.trim() === '') {
      throw new TypeError('accessToken must be a non-empty string.');
    }

    return this.#request.get('/users/me', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  }

  loginCustomer(email, password) {
    const validEmail = requireNonEmptyString(email, 'email');
    const validPassword = requireNonEmptyString(password, 'password');

    return this.#request.post('/users/login', {
      data: {
        email: validEmail,
        password: validPassword,
      },
    });
  }

  getProducts() {
    return this.#request.get('/products');
  }

  createCart() {
    return this.#request.post('/carts');
  }

  addCartItem(cartId, productId, quantity) {
    const encodedCartId = requirePathSegment(cartId, 'cartId');

    if (typeof productId !== 'string') {
      throw new TypeError('productId must be a string.');
    }

    if (!Number.isInteger(quantity)) {
      throw new TypeError('quantity must be an integer.');
    }

    return this.#request.post(`/carts/${encodedCartId}`, {
      data: {
        product_id: productId,
        quantity,
      },
    });
  }

  getCart(cartId) {
    const encodedCartId = requirePathSegment(cartId, 'cartId');
    return this.#request.get(`/carts/${encodedCartId}`);
  }
}
