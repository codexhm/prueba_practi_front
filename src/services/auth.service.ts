/**
 * Authentication service
 */

import { httpService } from './http.service';
import { API_ENDPOINTS } from '../config/api.config';
import type { LoginRequest, AuthResponse } from '../types';

/**
 * Authentication service class
 */
class AuthService {
  /**
   * Login user with email and password
   */
  public async login(credentials: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await httpService.post<AuthResponse>(
        API_ENDPOINTS.auth.login,
        credentials
      );

      // Store token and user in localStorage only on successful login
      if (response.accessToken) {
        localStorage.setItem('token', response.accessToken);
        localStorage.setItem('user', JSON.stringify(response.user));
        console.log('✅ Token guardado en localStorage:', response.accessToken.substring(0, 20) + '...');
        console.log('✅ Usuario guardado:', response.user.email);
      }

      return response;
    } catch (error) {
      // Clear any existing tokens on login failure
      this.logout();
      console.error('Login error:', error);
      throw error;
    }
  }

  /**
   * Logout user
   */
  public logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  /**
   * Check if user is authenticated
   */
  public isAuthenticated(): boolean {
    const token = localStorage.getItem('token');
    return !!token;
  }

  /**
   * Get stored user data
   */
  public getStoredUser(): any | null {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        return null;
      }
    }
    return null;
  }

  /**
   * Get stored token
   */
  public getStoredToken(): string | null {
    return localStorage.getItem('token');
  }
}

// Export singleton instance
export const authService = new AuthService();
