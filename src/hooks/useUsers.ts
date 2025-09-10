/**
 * Custom hook for user operations
 */

import { useState, useEffect } from 'react';
import type { User, CreateUserRequest, UpdateUserRequest, ApiError } from '../types';
import { userService } from '../services';

/**
 * Hook for managing users
 */
export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  /**
   * Fetch all users
   */
  const fetchUsers = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const fetchedUsers = await userService.getUsers();
      setUsers(fetchedUsers);
    } catch (err) {
      setError(err as ApiError);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Create new user
   */
  const createUser = async (userData: CreateUserRequest): Promise<User | null> => {
    try {
      setLoading(true);
      setError(null);
      const newUser = await userService.createUser(userData);
      setUsers(prev => [...prev, newUser]);
      return newUser;
    } catch (err) {
      setError(err as ApiError);
      return null;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update existing user
   */
  const updateUser = async (id: string, userData: UpdateUserRequest): Promise<User | null> => {
    try {
      setLoading(true);
      setError(null);
      const updatedUser = await userService.updateUser(id, userData);
      
      // Update the user in the local state immediately
      setUsers(prev => prev.map(user => user.id === id ? updatedUser : user));
      
      return updatedUser;
    } catch (err) {
      setError(err as ApiError);
      // If update failed, refresh the list to ensure consistency
      await fetchUsers();
      return null;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Toggle user active status
   */
  const toggleUserStatus = async (id: string): Promise<User | null> => {
    try {
      setLoading(true);
      setError(null);
      
      // Find the current user to toggle their status
      const currentUser = users.find(user => user.id === id);
      if (!currentUser) {
        throw new Error('Usuario no encontrado');
      }
      
      // Update with opposite status
      const updatedUser = await userService.updateUser(id, { 
        isActive: !currentUser.isActive 
      });
      
      // Update the user in the local state immediately
      setUsers(prev => prev.map(user => user.id === id ? updatedUser : user));
      
      return updatedUser;
    } catch (err) {
      setError(err as ApiError);
      // If update failed, refresh the list to ensure consistency
      await fetchUsers();
      return null;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Delete user
   */
  const deleteUser = async (id: string, refreshAfterDelete: boolean = true): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);
      await userService.deleteUser(id);
      
      if (refreshAfterDelete) {
        // Refresh the entire list from server to ensure consistency
        await fetchUsers();
      } else {
        // Just remove from local state
        setUsers(prev => prev.filter(user => user.id !== id));
      }
      
      return true;
    } catch (err) {
      setError(err as ApiError);
      // If delete failed, refresh the list to ensure consistency
      await fetchUsers();
      return false;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Refresh users list manually
   */
  const refreshUsers = async (): Promise<void> => {
    await fetchUsers();
  };

  /**
   * Clear error
   */
  const clearError = (): void => {
    setError(null);
  };

  // Fetch users on mount
  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    users,
    loading,
    error,
    fetchUsers,
    createUser,
    updateUser,
    toggleUserStatus,
    deleteUser,
    refreshUsers,
    clearError,
  };
}
