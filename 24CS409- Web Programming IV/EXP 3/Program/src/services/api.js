const API_BASE = "/api/transactions";

const handleResponse = async (response) => {
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.message || `Request failed with status ${response.status}`);
  }

  return payload;
};

export const fetchTransactions = async () => {
  const response = await fetch(API_BASE);
  const result = await handleResponse(response);
  return result.data || [];
};

export const createTransaction = async (transactionData) => {
  const response = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(transactionData),
  });
  const result = await handleResponse(response);
  return result.data;
};

export const updateTransaction = async (id, transactionData) => {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(transactionData),
  });
  const result = await handleResponse(response);
  return result.data;
};

export const deleteTransaction = async (id) => {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
  });
  const result = await handleResponse(response);
  return result.data;
};
