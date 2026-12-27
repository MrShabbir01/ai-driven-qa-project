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

  getCurrentUserWithoutAuth() {
    return this.#request.get('/users/me');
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

  getProducts(params) {
    return params ? this.#request.get('/products', { params }) : this.#request.get('/products');
  }

  searchProducts(query, page) {
    const validQuery = requireNonEmptyString(query, 'query');
    const params = page !== undefined ? { q: validQuery, page } : { q: validQuery };
    return this.#request.get('/products/search', { params });
  }

  getProduct(productId) {
    const encodedProductId = requirePathSegment(productId, 'productId');
    return this.#request.get(`/products/${encodedProductId}`);
  }

  getProductSpecs(productId) {
    const encodedProductId = requirePathSegment(productId, 'productId');
    return this.#request.get(`/products/${encodedProductId}/specs`);
  }

  getBrands() {
    return this.#request.get('/brands');
  }

  getFavorites(accessToken) {
    const validToken = requireNonEmptyString(accessToken, 'accessToken');
    return this.#request.get('/favorites', {
      headers: {
        Authorization: `Bearer ${validToken}`,
      },
    });
  }

  getFavorite(accessToken, favoriteId) {
    const validToken = requireNonEmptyString(accessToken, 'accessToken');
    const encodedFavoriteId = requirePathSegment(favoriteId, 'favoriteId');
    return this.#request.get(`/favorites/${encodedFavoriteId}`, {
      headers: {
        Authorization: `Bearer ${validToken}`,
      },
    });
  }

  getInvoicesWithoutAuth() {
    return this.#request.get('/invoices');
  }

  logoutWithoutAuth() {
    return this.#request.get('/users/logout');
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
