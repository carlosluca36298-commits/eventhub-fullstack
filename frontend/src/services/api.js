const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('eventhub_token');

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers
  };

  try {
    const res = await fetch(`${API_URL}${endpoint}`, config);
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      let errorMessage = data.message || `Error en la petición HTTP: ${res.status}`;
      if (data.errors && Array.isArray(data.errors) && data.errors.length > 0) {
        errorMessage = data.errors.map((e) => e.message).join(' | ');
      }
      const error = new Error(errorMessage);
      error.status = res.status;
      error.details = data.errors;
      throw error;
    }

    return data;
  } catch (err) {
    if (err.name === 'TypeError' && err.message === 'Failed to fetch') {
      throw new Error('No se pudo conectar con el servidor backend. Asegúrate de que la API esté corriendo.');
    }
    throw err;
  }
}

// 1. Módulo de Autenticación
export const authApi = {
  register: (userData) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    }),

  verifyEmail: (token) =>
    request(`/auth/verify-email/${token}`, {
      method: 'GET'
    }),

  resendVerification: (email) =>
    request('/auth/resend-verification', {
      method: 'POST',
      body: JSON.stringify({ email })
    }),

  login: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    }),

  getProfile: () =>
    request('/auth/profile', {
      method: 'GET'
    })
};

// 2. Módulo de Categorías (Entidad Relacionada)
export const categoriesApi = {
  getAll: () => request('/categories', { method: 'GET' }),

  getById: (id) => request(`/categories/${id}`, { method: 'GET' }),

  create: (categoryData) =>
    request('/categories', {
      method: 'POST',
      body: JSON.stringify(categoryData)
    }),

  update: (id, categoryData) =>
    request(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(categoryData)
    }),

  delete: (id) =>
    request(`/categories/${id}`, {
      method: 'DELETE'
    })
};

// 3. Módulo de Eventos (Entidad Principal)
export const eventsApi = {
  getAll: (params = {}) => {
    const searchParams = new URLSearchParams();
    if (params.category) searchParams.append('category', params.category);
    if (params.search) searchParams.append('search', params.search);
    if (params.startDate) searchParams.append('startDate', params.startDate);
    if (params.endDate) searchParams.append('endDate', params.endDate);
    if (params.page) searchParams.append('page', params.page);
    if (params.limit) searchParams.append('limit', params.limit);

    const queryString = searchParams.toString();
    return request(`/events${queryString ? `?${queryString}` : ''}`, {
      method: 'GET'
    });
  },

  getById: (id) => request(`/events/${id}`, { method: 'GET' }),

  getMyEvents: () => request('/events/my-events', { method: 'GET' }),

  create: (eventData) =>
    request('/events', {
      method: 'POST',
      body: JSON.stringify(eventData)
    }),

  update: (id, eventData) =>
    request(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(eventData)
    }),

  delete: (id) =>
    request(`/events/${id}`, {
      method: 'DELETE'
    })
};
