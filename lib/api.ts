import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { TemplateCategory } from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

const getToken = (): string | null => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("jwt_token");
  }
  return null;
};

const now = new Date().toISOString(); // 2025-09-05T21:53:00.000Z (EAT is UTC+3)

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor for adding JWT token to protected requests
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getToken();
  console.log(`[${now}] API request: ${config.url}, Token: ${token?.slice(0, 10)}...`);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor for handling errors globally
api.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log(`[${now}] API response: ${response.config.url}, Status: ${response.status}, Data:`, response.data);
    return response;
  },
  (error: AxiosError) => {
    console.error(`[${now}] API error: ${error.config?.url}, Status: ${error.response?.status}, Data:`, error.response?.data);
    if (error.response?.status === 401) {
      localStorage.removeItem('jwt_token');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || { error: 'Server error' });
  }
);

// Auth APIs
export const registerUser = async (data: any): Promise<any> => {
  const response = await api.post('/auth/register', data);
  return response.data;
};

export const loginUser = async (data: { email: string; password: string }): Promise<{ token: string; user: any }> => {
  const response = await api.post("/auth/login", data);
  if (typeof window !== "undefined") {
    localStorage.setItem("jwt_token", response.data.token);
  }
  return response.data;
};

export const getCurrentUser = async (): Promise<any> => {
  const response = await api.get("/auth/me");
  return response.data;
};

// Template APIs
export const getTemplates = async (category: TemplateCategory = null): Promise<any[]> => {
  const params = category ? { category } : {};
  const response = await api.get('/templates', { params });
  return response.data;
};

export const getTemplateById = async (id: string): Promise<any> => {
  const response = await api.get(`/templates/${id}`);
  return response.data;
};

// Website APIs
export const createWebsite = async (data: any): Promise<any> => {
  const response = await api.post('/websites', data);
  return response.data;
};

export const getWebsites = async (): Promise<any[]> => {
  const response = await api.get('/websites');
  return response.data;
};

export const getWebsiteById = async (id: string): Promise<any> => {
  const response = await api.get(`/websites/${id}`);
  return response.data;
};

export const updateWebsite = async (id: string, data: any): Promise<any> => {
  const response = await api.put(`/websites/${id}`, data);
  return response.data;
};

export const deleteWebsite = async (id: string): Promise<any> => {
  const response = await api.delete(`/websites/${id}`);
  return response.data;
};

// Section APIs
export const createSection = async (data: any): Promise<any> => {
  const response = await api.post('/sections', data);
  return response.data;
};

export const getSectionById = async (id: string): Promise<any> => {
  const response = await api.get(`/sections/${id}`);
  return response.data;
};

export const updateSection = async (id: string, data: any, isMultipart = false): Promise<any> => {
  if (isMultipart) {
    const formData = new FormData();
    for (const key in data) {
      formData.append(key, data[key]);
    }
    const response = await api.put(`/sections/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  }
  const response = await api.put(`/sections/${id}`, data);
  return response.data;
};

export const deleteSection = async (id: string): Promise<any> => {
  const response = await api.delete(`/sections/${id}`);
  return response.data;
};

// Ownership APIs
export const createOwnership = async (data: any): Promise<any> => {
  const response = await api.post('/ownership', data);
  return response.data;
};

export const getOwnershipByWebsite = async (websiteId: string): Promise<any> => {
  const response = await api.get(`/ownership/${websiteId}`);
  return response.data;
};

export default api;