function handleError(response, data, errorMessage) {
  if (!response.ok) {
    const error = new Error(data?.message || errorMessage);
    error.status = response.status;
    throw error;
  }
}

export async function createOrder(items) {
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ items }),
  });

  const data = await response.json().catch(() => null);

  handleError(response, data, "Failed to create order");

  return data;
}

export async function getOrders() {
  const response = await fetch("/api/orders");

  const data = await response.json().catch(() => null);

  handleError(response, data, "Failed to fetch orders");

  return data;
}

export async function cancelOrder(orderId) {
  const response = await fetch(`/api/orders/${orderId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      status: "cancelled",
    }),
  });

  const data = await response.json().catch(() => null);

  handleError(response, data, "Failed to cancel order");

  return data;
}

export async function fetchAdminOrders(page, status) {
  const params = new URLSearchParams({
    page: String(page),
  });

  if (status) {
    params.set("status", status);
  }

  const response = await fetch(`/api/admin/orders?${params}`);

  const data = await response.json().catch(() => null);

  handleError(response, data, "Failed to fetch admin orders");

  return data;
}
