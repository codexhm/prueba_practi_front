/**
 * HTTP client service with Axios and JWT interceptors
 */

import axios from 'axios';
import type { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import { API_CONFIG } from '../config/api.config';
import type { ApiError } from '../types';

/**
 * HTTP client class with JWT token management
 */
class HttpService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_CONFIG.BASE_URL,
      timeout: API_CONFIG.TIMEOUT,
      headers: API_CONFIG.HEADERS,
    });

    this.setupInterceptors();
  }

  /**
   * Setup request and response interceptors
   */
  private setupInterceptors(): void {
    // Request interceptor to add JWT token
    this.api.interceptors.request.use(
      (config) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
          console.log('🔑 Token agregado a la petición:', token.substring(0, 20) + '...');
        } else {
          console.log('⚠️ No se encontró token en localStorage');
        }
        return config;
      },
      (error) => {
        console.error('❌ Error en request interceptor:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      (error: AxiosError) => {
        console.error('❌ Error en response:', error.response?.status, error.response?.data);
        
        if (error.response?.status === 401) {
          // Only handle unauthorized if we're not on login page
          // and if we actually have a stored token (to avoid login failures)
          const isLoginPage = window.location.pathname.includes('/login');
          const hasStoredToken = this.getToken();
          
          console.log('🚪 Error 401 detectado. Login page:', isLoginPage, 'Has token:', !!hasStoredToken);
          
          if (!isLoginPage && hasStoredToken) {
            console.log('🚪 Token inválido o expirado, redirigiendo al login');
            // Token expired or invalid, redirect to login
            this.handleUnauthorized();
          }
        } else if (error.response?.status === 403) {
          console.log('🚫 Error 403 - Acceso denegado por falta de permisos');
          // Don't redirect on 403, just show the error to the user
          // The component should handle this gracefully
        }
        return Promise.reject(this.formatError(error));
      }
    );
  }

  /**
   * Get stored JWT token
   */
  private getToken(): string | null {
    return localStorage.getItem('token');
  }

  /**
   * Handle unauthorized access
   */
  private handleUnauthorized(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Redirect to login page
    window.location.href = '/login';
  }

  /**
   * Format error response
   */
  private formatError(error: AxiosError): ApiError {
    if (error.response?.data) {
      const errorData = error.response.data as any;
      return {
        message: errorData.message || 'Error en la petición',
        statusCode: error.response.status,
        error: errorData.error,
        timestamp: errorData.timestamp,
        path: errorData.path,
      };
    }

    return {
      message: error.message || 'Error de conexión',
      statusCode: error.response?.status || 0,
    };
  }

  /**
   * Generic GET request
   */
  public async get<T>(url: string): Promise<T> {
    const response = await this.api.get<T>(url);
    return response.data;
  }

  /**
   * Generic POST request
   */
  public async post<T>(url: string, data?: any): Promise<T> {
    const response = await this.api.post<T>(url, data);
    return response.data;
  }

  /**
   * Generic PUT request
   */
  public async put<T>(url: string, data?: any): Promise<T> {
    const response = await this.api.put<T>(url, data);
    return response.data;
  }

  /**
   * Generic PATCH request
   */
  public async patch<T>(url: string, data?: any): Promise<T> {
    const response = await this.api.patch<T>(url, data);
    return response.data;
  }

  /**
   * Generic DELETE request
   */
  public async delete<T>(url: string): Promise<T> {
    const response = await this.api.delete<T>(url);
    return response.data;
  }
}

// Export singleton instance
export const httpService = new HttpService();
