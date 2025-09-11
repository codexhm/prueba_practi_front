/**
 * Authentication related types based on backend DTOs
 */

import { RolUser } from './user.types';

/**
 * Login request interface
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Authentication response interface
 */
export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
  user: UserResponse;
}


/**
 * User response interface (matches backend UsuarioResponseDto)
 */
export interface UserResponse {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  isActive: boolean;
  rolUser: RolUser;
  createdAt: string;
  updatedAt: string;
}

/**
 * Authentication context state
 */
export interface AuthState {
  user: UserResponse | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

/**
 * Authentication context actions
 */
export interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => void;
}
