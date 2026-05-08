import { ApiResponse } from '../types';

const API_URL = (import.meta.env.VITE_API_URL || 'https://coachiq-backend.onrender.com/api/v1').replace(/\/$/, '');

class ApiClient {
  private token: string | null = null;

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('authToken', token);
  }

  getToken() {
    return this.token || localStorage.getItem('authToken');
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('authToken');
  }

  private async request<T>(
    method: string,
    endpoint: string,
    body?: any,
  ): Promise<T> {
    // Ensure endpoint starts with /
    const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const url = `${API_URL}${normalizedEndpoint}`;
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const options: RequestInit = {
      method,
      headers,
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error || `HTTP ${response.status}: ${response.statusText}`,
      );
    }

    return response.json();
  }

  get<T>(endpoint: string) {
    return this.request<ApiResponse<T>>('GET', endpoint);
  }

  post<T>(endpoint: string, body: any) {
    return this.request<ApiResponse<T>>('POST', endpoint, body);
  }

  put<T>(endpoint: string, body: any) {
    return this.request<ApiResponse<T>>('PUT', endpoint, body);
  }

  patch<T>(endpoint: string, body: any) {
    return this.request<ApiResponse<T>>('PATCH', endpoint, body);
  }

  delete<T>(endpoint: string) {
    return this.request<ApiResponse<T>>('DELETE', endpoint);
  }
}

export const apiClient = new ApiClient();
