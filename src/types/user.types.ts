/**
 * User related types based on backend DTOs
 */

/**
 * User response interface (matches backend UsuarioResponseDto)
 */
export interface User {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Create user request interface (matches backend CreateUsuarioDto)
 */
export interface CreateUserRequest {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
}

/**
 * Update user request interface (matches backend UpdateUsuarioDto)
 */
export interface UpdateUserRequest {
  nombre?: string;
  apellido?: string;
  email?: string;
  password?: string;
  isActive?: boolean;
}

/**
 * User form data interface for frontend forms
 */
export interface UserFormData {
  nombre: string;
  apellido: string;
  email: string;
  password?: string;
  isActive: boolean;
}
