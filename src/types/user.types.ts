/**
 * User related types based on backend DTOs
 */

/**
 * User roles constant
 */
export const RolUser = {
  ADMIN: 'admin',
  USER: 'user',
} as const;

export type RolUser = typeof RolUser[keyof typeof RolUser];

/**
 * User response interface (matches backend UsuarioResponseDto)
 */
export interface User {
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
 * Create user request interface (matches backend CreateUsuarioDto)
 */
export interface CreateUserRequest {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
  rolUser?: RolUser;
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
  rolUser?: RolUser;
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
  rolUser: RolUser;
}
