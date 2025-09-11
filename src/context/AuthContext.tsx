/**
 * Authentication Context Provider
 */

import { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AuthState, AuthContextType, UserResponse } from '../types';
import { RolUser } from '../types';
import { authService } from '../services';

/**
 * Authentication actions
 */
type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: UserResponse; token: string } }
  | { type: 'LOGIN_FAILURE' }
  | { type: 'LOGOUT' }
  | { type: 'CHECK_AUTH'; payload: { user: UserResponse; token: string } }
  | { type: 'SET_LOADING'; payload: boolean };

/**
 * Initial authentication state
 */
const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
};

/**
 * Authentication reducer
 */
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        isLoading: true,
      };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      };
    case 'CHECK_AUTH':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    default:
      return state;
  }
}

/**
 * Authentication context
 */
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Authentication provider props
 */
interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Authentication provider component
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  /**
   * Check authentication status on app load
   */
  useEffect(() => {
    checkAuth();
  }, []);

  /**
   * Login function
   */
  const login = async (email: string, password: string): Promise<void> => {
    try {
      dispatch({ type: 'LOGIN_START' });
      
      const response = await authService.login({ email, password });
      
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: {
          user: response.user,
          token: response.accessToken,
        },
      });
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' });
      throw error;
    }
  };

  /**
   * Logout function
   */
  const logout = (): void => {
    authService.logout();
    dispatch({ type: 'LOGOUT' });
  };

  /**
   * Check authentication status
   */
  const checkAuth = (): void => {
    const token = authService.getStoredToken();
    const user = authService.getStoredUser();

    if (token && user) {
      dispatch({
        type: 'CHECK_AUTH',
        payload: { user, token },
      });
    } else {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const contextValue: AuthContextType = {
    ...state,
    login,
    logout,
    checkAuth,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook to use authentication context with role-based utilities
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  /**
   * Check if current user is admin
   */
  const isAdmin = (): boolean => {
    return context.user?.rolUser === RolUser.ADMIN;
  };

  /**
   * Check if current user is regular user
   */
  const isUser = (): boolean => {
    return context.user?.rolUser === RolUser.USER;
  };

  /**
   * Check if current user has admin privileges
   */
  const canManageUsers = (): boolean => {
    return isAdmin();
  };

  /**
   * Check if current user can create users
   */
  const canCreateUsers = (): boolean => {
    return context.isAuthenticated; // Both admin and user can create
  };

  /**
   * Check if current user can view users
   */
  const canViewUsers = (): boolean => {
    return context.isAuthenticated; // Both admin and user can view
  };

  /**
   * Get display name for user role
   */
  const getUserRoleDisplayName = (): string => {
    if (!context.user) return '';
    return context.user.rolUser === RolUser.ADMIN ? 'Administrador' : 'Usuario';
  };

  return {
    ...context,
    isAdmin,
    isUser,
    canManageUsers,
    canCreateUsers,
    canViewUsers,
    getUserRoleDisplayName,
  };
}
