function requiredValue(name, environment) {
  const value = environment[name];
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${name} is required.`);
  }

  return value.trim();
}

function requiredHttpUrl(name, environment) {
  const value = requiredValue(name, environment);
  let url;

  try {
    url = new URL(value);
  } catch {
    throw new Error(`${name} must be an absolute HTTP(S) URL.`);
  }

  if (
    !['http:', 'https:'].includes(url.protocol) ||
    !url.hostname ||
    url.username ||
    url.password
  ) {
    throw new Error(`${name} must be an absolute HTTP(S) URL without embedded credentials.`);
  }

  return url.href;
}

export function requireToolshopBaseUrl(environment = process.env) {
  return requiredHttpUrl('TOOLSHOP_BASE_URL', environment);
}

export function requireToolshopCredentials(environment = process.env) {
  const password = environment.TOOLSHOP_USER_PASSWORD;
  if (typeof password !== 'string' || password.trim() === '') {
    throw new Error('TOOLSHOP_USER_PASSWORD is required.');
  }

  return {
    email: requiredValue('TOOLSHOP_USER_EMAIL', environment),
    password,
  };
}

export function requireToolshopUserDisplayName(environment = process.env) {
  return requiredValue('TOOLSHOP_USER_DISPLAY_NAME', environment);
}

export function requireToolshopSecondaryCredentials(environment = process.env) {
  const password = environment.TOOLSHOP_USER2_PASSWORD;
  if (typeof password !== 'string' || password.trim() === '') {
    throw new Error('TOOLSHOP_USER2_PASSWORD is required.');
  }

  return {
    email: requiredValue('TOOLSHOP_USER2_EMAIL', environment),
    password,
  };
}

export function requireToolshopApiBaseUrl(environment = process.env) {
  return requiredHttpUrl('TOOLSHOP_API_BASE_URL', environment);
}
