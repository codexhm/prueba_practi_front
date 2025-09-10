/**
 * API related types and interfaces
 */

/**
 * Generic API error response
 */
export interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
  timestamp?: string;
  path?: string;
}

/**
 * API response wrapper for consistent handling
 */
export interface ApiResponse<T = any> {
  data?: T;
  error?: ApiError;
  success: boolean;
}

/**
 * HTTP methods
 */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/**
 * API endpoints configuration
 */
export interface ApiEndpoints {
  auth: {
    login: string;
  };
  users: {
    list: string;
    create: string;
    getById: (id: string) => string;
    update: (id: string) => string;
    delete: (id: string) => string;
  };
}
