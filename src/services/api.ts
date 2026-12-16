// src/services/api.ts
// API Service for Martin Masale Backend Communication

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost/backend/api';

export const BACKEND_BASE_URL =
  import.meta.env.VITE_BACKEND_URL || 'http://localhost/backend';

// Helper for auth token storage
export const getAdminToken = (): string | null => {
  return localStorage.getItem('martin_admin_token');
};

export const setAdminToken = (token: string) => {
  localStorage.setItem('martin_admin_token', token);
};

export const removeAdminToken = () => {
  localStorage.removeItem('martin_admin_token');
  localStorage.removeItem('martin_admin_user');
};

export const getAdminUser = () => {
  const u = localStorage.getItem('martin_admin_user');
  try {
    return u ? JSON.parse(u) : null;
  } catch {
    return null;
  }
};

export const setAdminUser = (user: any) => {
  localStorage.setItem('martin_admin_user', JSON.stringify(user));
};

async function parseSafeJson<T>(res: Response): Promise<{ success: boolean; message: string; data?: T }> {
  const rawText = await res.text();
  if (!rawText || !rawText.trim()) {
    return {
      success: false,
      message: `Backend returned an empty response (HTTP ${res.status}). Check PHP/MySQL setup on Hostinger.`,
    };
  }
  try {
    return JSON.parse(rawText);
  } catch {
    const preview = rawText.replace(/<[^>]+>/g, ' ').trim().slice(0, 140);
    return {
      success: false,
      message: `Invalid server response (HTTP ${res.status}): ${preview || 'Non-JSON output'}`,
    };
  }
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; message: string; data?: T }> {
  const token = getAdminToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
    headers['X-Admin-Token'] = token;
  }

  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const res = await fetch(url, {
      ...options,
      headers,
    });

    return await parseSafeJson<T>(res);
  } catch (err: any) {
    return {
      success: false,
      message: err.message || 'Network error: could not connect to backend server.',
    };
  }
}

// -------------------------------------------------------------
// Authentication
// -------------------------------------------------------------
export const apiLogin = async (username: string, password: string) => {
  return request<{ token: string; admin: any }>('/auth.php?action=login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
};

export const apiVerifyToken = async () => {
  return request<{ admin: any }>('/auth.php?action=verify', {
    method: 'GET',
  });
};

export const apiChangePassword = async (oldPass: string, newPass: string) => {
  return request('/auth.php?action=change_password', {
    method: 'POST',
    body: JSON.stringify({ old_password: oldPass, new_password: newPass }),
  });
};

// -------------------------------------------------------------
// Categories
// -------------------------------------------------------------
export const apiGetCategories = async (includeInactive = false, withSubcategories = false) => {
  const q = new URLSearchParams();
  if (includeInactive) q.append('all', 'true');
  if (withSubcategories) q.append('with_subcategories', 'true');
  return request<any[]>(`/categories.php?${q.toString()}`);
};

export const apiCreateCategory = async (data: any) => {
  return request('/categories.php', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const apiUpdateCategory = async (data: any) => {
  return request('/categories.php', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

export const apiDeleteCategory = async (id: number) => {
  return request(`/categories.php?id=${id}`, {
    method: 'DELETE',
  });
};

// -------------------------------------------------------------
// Subcategories
// -------------------------------------------------------------
export const apiGetSubcategories = async (categoryId?: number, includeInactive = false) => {
  const q = new URLSearchParams();
  if (categoryId) q.append('category_id', String(categoryId));
  if (includeInactive) q.append('all', 'true');
  return request<any[]>(`/subcategories.php?${q.toString()}`);
};

export const apiCreateSubcategory = async (data: any) => {
  return request('/subcategories.php', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const apiUpdateSubcategory = async (data: any) => {
  return request('/subcategories.php', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

export const apiDeleteSubcategory = async (id: number) => {
  return request(`/subcategories.php?id=${id}`, {
    method: 'DELETE',
  });
};

// -------------------------------------------------------------
// Products
// -------------------------------------------------------------
export const apiGetProducts = async (categoryId?: number, subcategoryId?: number, includeInactive = false) => {
  const q = new URLSearchParams();
  if (categoryId) q.append('category_id', String(categoryId));
  if (subcategoryId) q.append('subcategory_id', String(subcategoryId));
  if (includeInactive) q.append('all', 'true');
  return request<any[]>(`/products.php?${q.toString()}`);
};

export const apiGetProduct = async (idOrSlug: string | number) => {
  const param = typeof idOrSlug === 'number' ? `id=${idOrSlug}` : `slug=${encodeURIComponent(idOrSlug)}`;
  return request<any>(`/products.php?${param}`);
};

export const apiCreateProduct = async (data: any) => {
  return request('/products.php', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const apiUpdateProduct = async (data: any) => {
  return request('/products.php', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

export const apiDeleteProduct = async (id: number) => {
  return request(`/products.php?id=${id}`, {
    method: 'DELETE',
  });
};

// -------------------------------------------------------------
// Banners
// -------------------------------------------------------------
export const apiGetBanners = async (type?: string, includeInactive = false) => {
  const q = new URLSearchParams();
  if (type) q.append('type', type);
  if (includeInactive) q.append('all', 'true');
  return request<any[]>(`/banners.php?${q.toString()}`);
};

export const apiCreateBanner = async (data: any) => {
  return request('/banners.php', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const apiUpdateBanner = async (data: any) => {
  return request('/banners.php', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

export const apiDeleteBanner = async (id: number) => {
  return request(`/banners.php?id=${id}`, {
    method: 'DELETE',
  });
};

// -------------------------------------------------------------
// Image Upload
// -------------------------------------------------------------
export const apiUploadImage = async (
  file: File
): Promise<{ success: boolean; message: string; data?: { url: string; filename: string; size: number; mime: string } }> => {
  const token = getAdminToken();
  const formData = new FormData();
  formData.append('file', file);

  const headers: Record<string, string> = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
    headers['X-Admin-Token'] = token;
  }

  try {
    const res = await fetch(`${API_BASE_URL}/upload.php`, {
      method: 'POST',
      headers,
      body: formData,
    });
    return await parseSafeJson<{ url: string; filename: string; size: number; mime: string }>(res);
  } catch (err: any) {
    return {
      success: false,
      message: err.message || 'Image upload failed.',
    };
  }
};
