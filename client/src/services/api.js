const API_URL = "http://localhost:5000";

async function handleResponse(response, defaultErrorMessage) {
  if (!response.ok) {
    let errorMessage = defaultErrorMessage;

    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorData.error || defaultErrorMessage;
    } catch {
      try {
        errorMessage = await response.text();
      } catch {
        errorMessage = defaultErrorMessage;
      }
    }

    throw new Error(errorMessage);
  }

  const contentType = response.headers.get("content-type");

  if (contentType && contentType.includes("application/json")) {
    return response.json();
  }

  return null;
}

// Hämta alla produkter
export async function getProducts() {
  const response = await fetch(`${API_URL}/products`);
  return handleResponse(response, "Kunde inte hämta produkter");
}

// Hämta en produkt
export async function getProduct(productId) {
  const response = await fetch(`${API_URL}/products/${productId}`);
  return handleResponse(response, "Kunde inte hämta produkten");
}

// Skapa produkt
export async function createProduct(productData) {
  const response = await fetch(`${API_URL}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });

  return handleResponse(response, "Kunde inte skapa produkt");
}

// Uppdatera produkt
export async function updateProduct(productId, productData) {
  const response = await fetch(`${API_URL}/products/${productId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });

  return handleResponse(response, "Kunde inte uppdatera produkt");
}

// Ta bort produkt
export async function deleteProduct(productId) {
  const response = await fetch(`${API_URL}/products/${productId}`, {
    method: "DELETE",
  });

  return handleResponse(response, "Kunde inte ta bort produkt");
}

// Skapa review
export async function createReview(reviewData) {
  const response = await fetch(`${API_URL}/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(reviewData),
  });

  return handleResponse(response, "Kunde inte skapa review");
}

// Hämta kundvagn
export async function getCart(userId) {
  const response = await fetch(`${API_URL}/cart/${userId}`);
  return handleResponse(response, "Kunde inte hämta varukorgen");
}

// Lägg till i kundvagn
export async function addToCart(productId, amount = 1) {
  const response = await fetch(`${API_URL}/cart/addProduct`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId: 1,
      productId,
      amount,
    }),
  });

  return handleResponse(response, "Kunde inte lägga till i varukorgen");
}

// Uppdatera antal i kundvagn
export async function updateCartQuantity(userId, productId, quantity) {
  const response = await fetch(`${API_URL}/cart/updateQuantity`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId,
      productId,
      quantity,
    }),
  });

  return handleResponse(response, "Kunde inte uppdatera antal");
}

// Ta bort från kundvagn
export async function removeFromCart(userId, productId) {
  const response = await fetch(`${API_URL}/cart/removeProduct`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId,
      productId,
    }),
  });

  return handleResponse(response, "Kunde inte ta bort produkt");
}