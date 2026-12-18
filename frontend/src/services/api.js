const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');

async function request(path, options = {}) {
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  };

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, config);
  } catch {
    throw new Error(
      'Unable to reach the InternTrack server. Please ensure the backend is running.'
    );
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(
      data?.message || `Request failed with status ${response.status}`
    );
    error.status = response.status;
    error.errors = data?.errors || null;
    throw error;
  }

  return data;
}

export async function fetchApplications(filters = {}) {
  const params = new URLSearchParams();
  if (filters.search?.trim()) params.set('search', filters.search.trim());
  if (filters.status && filters.status !== 'All') params.set('status', filters.status);
  if (filters.workMode && filters.workMode !== 'All') params.set('workMode', filters.workMode);
  if (filters.priority && filters.priority !== 'All') params.set('priority', filters.priority);
  if (filters.sort) params.set('sort', filters.sort);

  const queryString = params.toString();
  const path = queryString ? `/applications?${queryString}` : '/applications';
  return request(path);
}

export async function fetchStats() {
  return request('/applications/stats');
}

export async function createApplication(payload) {
  return request('/applications', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateApplication(id, payload) {
  return request(`/applications/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function updateApplicationStatus(id, status) {
  return request(`/applications/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export async function deleteApplication(id) {
  return request(`/applications/${id}`, {
    method: 'DELETE',
  });
}
