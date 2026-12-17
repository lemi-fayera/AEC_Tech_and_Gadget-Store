const API_BASE_URL = import.meta.env.VITE_API_URL;

/**
 * Builds the /products endpoint URL using VITE_API_URL from .env.
 */
function getProductsUrl(id = '') {
  if (!API_BASE_URL) {
    throw new Error('VITE_API_URL is missing. Check your .env configuration.');
  }
  return id ? `${API_BASE_URL}/products/${id}` : `${API_BASE_URL}/products`;
}

/**
 * Validates HTTP status (fetch only rejects on network failures) and parses JSON.
 */
async function parseJsonResponse(response, errorMessage) {
  if (!response.ok) {
    throw new Error(`${errorMessage} (HTTP ${response.status})`);
  }
  if (response.status === 204) {
    return null;
  }
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

/**
 * Retrieves all products from json-server.
 */
export async function getAllProducts() {
  const response = await fetch(getProductsUrl());
  return parseJsonResponse(response, 'Failed to load products');
}

/**
 * Retrieves a single product by its string ID.
 */
export async function getProductById(id) {
  const response = await fetch(getProductsUrl(id));
  return parseJsonResponse(response, `Could not find product with ID "${id}"`);
}

/**
 * Creates a new product record in db.json.
 */
export async function createProduct(productData) {
  const response = await fetch(getProductsUrl(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(productData),
  });
  return parseJsonResponse(response, 'Failed to create product');
}

/**
 * Updates product fields (such as specifications or inStock) using PATCH.
 */
export async function updateProduct(id, productData) {
  const response = await fetch(getProductsUrl(id), {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(productData),
  });
  return parseJsonResponse(response, 'Failed to update product');
}

/**
 * Deletes a product by its string ID from db.json.
 */
export async function deleteProduct(id) {
  const response = await fetch(getProductsUrl(id), {
    method: 'DELETE',
  });
  return parseJsonResponse(response, 'Failed to delete product');
}
