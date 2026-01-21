
import { ApiResponse, AuthResponse, Category, Article } from '../types';

export const BASE_URL = import.meta.env.VITE_API_BASE_URL;
export const API_BASE = `${BASE_URL}/api`;
export const IMAGE_BASE_URL = BASE_URL;

const getAuthHeader = () => {
  const token = localStorage.getItem('knpi_token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

export const api = {
  // Auth
  login: async (credentials: any): Promise<AuthResponse> => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    if (!res.ok) throw new Error('Login failed');
    return res.json();
  },

  logout: async () => {
    return fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      headers: { ...getAuthHeader() },
    });
  },

  // Categories
  getCategories: async (): Promise<Category[]> => {
    const res = await fetch(`${API_BASE}/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    const data = await res.json();
    return Array.isArray(data) ? data : data.data;
  },

  createCategory: async (name: string): Promise<Category> => {
    const res = await fetch(`${API_BASE}/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error('Failed to create category');
    return res.json();
  },

  updateCategory: async (id: string, name: string): Promise<Category> => {
    const res = await fetch(`${API_BASE}/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error('Failed to update category');
    return res.json();
  },

  deleteCategory: async (id: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/categories/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() },
    });
    if (!res.ok) throw new Error('Failed to delete category');
  },

  // Articles
  getArticles: async (): Promise<Article[]> => {
    const res = await fetch(`${API_BASE}/article`);
    if (!res.ok) throw new Error('Failed to fetch articles');
    const data = await res.json();
    return Array.isArray(data) ? data : data.data;
  },

  getArticle: async (id: string): Promise<Article> => {
    const res = await fetch(`${API_BASE}/article/${id}`);
    if (!res.ok) throw new Error('Failed to fetch article');
    return res.json();
  },

  createArticle: async (formData: FormData): Promise<Article> => {
    const res = await fetch(`${API_BASE}/article`, {
      method: 'POST',
      headers: { ...getAuthHeader() },
      body: formData, // No content-type header for multipart/form-data
    });
    if (!res.ok) throw new Error('Failed to create article');
    return res.json();
  },

  updateArticle: async (id: string, formData: FormData): Promise<Article> => {
    const res = await fetch(`${API_BASE}/article/${id}`, {
      method: 'PUT',
      headers: { ...getAuthHeader() },
      body: formData,
    });
    if (!res.ok) throw new Error('Failed to update article');
    return res.json();
  },

  deleteArticle: async (id: string): Promise<void> => {
    const res = await fetch(`${API_BASE}/article/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() },
    });
    if (!res.ok) throw new Error('Failed to delete article');
  },
};
