/**
 * User service for CRUD operations
 */

import { httpService } from './http.service';
import { API_ENDPOINTS } from '../config/api.config';
import type { User, CreateUserRequest, UpdateUserRequest } from '../types';

/**
 * User service class
 */
class UserService {
  /**
   * Get all users
   */
  public async getUsers(): Promise<User[]> {
    try {
      return await httpService.get<User[]>(API_ENDPOINTS.users.list);
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  /**
   * Get user by ID
   */
  public async getUserById(id: string): Promise<User> {
    try {
      return await httpService.get<User>(API_ENDPOINTS.users.getById(id));
    } catch (error) {
      console.error(`Error fetching user ${id}:`, error);
      throw error;
    }
  }

  /**
   * Create new user
   */
  public async createUser(userData: CreateUserRequest): Promise<User> {
    try {
      return await httpService.post<User>(API_ENDPOINTS.users.create, userData);
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  /**
   * Update user by ID
   */
  public async updateUser(id: string, userData: UpdateUserRequest): Promise<User> {
    try {
      return await httpService.patch<User>(API_ENDPOINTS.users.update(id), userData);
    } catch (error) {
      console.error(`Error updating user ${id}:`, error);
      throw error;
    }
  }

  /**
   * Delete user by ID
   */
  public async deleteUser(id: string): Promise<void> {
    try {
      await httpService.delete(API_ENDPOINTS.users.delete(id));
    } catch (error) {
      console.error(`Error deleting user ${id}:`, error);
      throw error;
    }
  }
}

// Export singleton instance
export const userService = new UserService();
