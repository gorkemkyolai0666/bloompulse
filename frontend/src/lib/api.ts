const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4026/api';

interface RequestOptions {
  method?: string;
  body?: unknown;
  token?: string | null;
}

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, token } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'İstek başarısız' }));
    throw new ApiError(response.status, error.message || 'İstek başarısız');
  }

  return response.json();
}

function listRequest(endpoint: string, token: string, params?: Record<string, string | number | undefined>) {
  const query = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) query.set(key, String(value));
    });
  }
  const qs = query.toString();
  return request(`${endpoint}${qs ? `?${qs}` : ''}`, { token });
}

export const api = {
  auth: {
    register: (data: {
      email: string;
      password: string;
      firstName: string;
      lastName: string;
      firmName: string;
      phone?: string;
      city?: string;
      state?: string;
    }) => request('/auth/register', { method: 'POST', body: data }),

    login: (data: { email: string; password: string }) =>
      request('/auth/login', { method: 'POST', body: data }),

    me: (token: string) => request('/auth/me', { token }),
  },

  dashboard: {
    stats: (token: string) => request('/dashboard/stats', { token }),
  },

  orders: {
    list: (token: string, params?: { page?: number; status?: string; clientName?: string }) =>
      listRequest('/orders', token, params),
    create: (token: string, data: Record<string, unknown>) =>
      request('/orders', { method: 'POST', body: data, token }),
    update: (token: string, id: string, data: Record<string, unknown>) =>
      request(`/orders/${id}`, { method: 'PATCH', body: data, token }),
    delete: (token: string, id: string) =>
      request(`/orders/${id}`, { method: 'DELETE', token }),
  },

  stems: {
    list: (token: string, params?: { page?: number; condition?: string }) =>
      listRequest('/stems', token, params),
    create: (token: string, data: Record<string, unknown>) =>
      request('/stems', { method: 'POST', body: data, token }),
    update: (token: string, id: string, data: Record<string, unknown>) =>
      request(`/stems/${id}`, { method: 'PATCH', body: data, token }),
    delete: (token: string, id: string) =>
      request(`/stems/${id}`, { method: 'DELETE', token }),
  },

  deliveries: {
    list: (token: string, params?: { page?: number; status?: string }) =>
      listRequest('/deliveries', token, params),
    create: (token: string, data: Record<string, unknown>) =>
      request('/deliveries', { method: 'POST', body: data, token }),
    update: (token: string, id: string, data: Record<string, unknown>) =>
      request(`/deliveries/${id}`, { method: 'PATCH', body: data, token }),
    delete: (token: string, id: string) =>
      request(`/deliveries/${id}`, { method: 'DELETE', token }),
  },

  workshops: {
    list: (token: string, params?: { page?: number; status?: string }) =>
      listRequest('/workshops', token, params),
    create: (token: string, data: Record<string, unknown>) =>
      request('/workshops', { method: 'POST', body: data, token }),
    update: (token: string, id: string, data: Record<string, unknown>) =>
      request(`/workshops/${id}`, { method: 'PATCH', body: data, token }),
    delete: (token: string, id: string) =>
      request(`/workshops/${id}`, { method: 'DELETE', token }),
  },

  varieties: {
    list: (token: string, params?: { page?: number; status?: string }) =>
      listRequest('/varieties', token, params),
    create: (token: string, data: Record<string, unknown>) =>
      request('/varieties', { method: 'POST', body: data, token }),
    update: (token: string, id: string, data: Record<string, unknown>) =>
      request(`/varieties/${id}`, { method: 'PATCH', body: data, token }),
    delete: (token: string, id: string) =>
      request(`/varieties/${id}`, { method: 'DELETE', token }),
  },

  firm: {
    get: (token: string) => request('/firm', { token }),
    update: (token: string, data: Record<string, unknown>) =>
      request('/firm', { method: 'PATCH', body: data, token }),
  },
};

export { ApiError };
