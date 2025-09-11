/**
 * Toast notifications hook
 */

import { useState, useCallback } from 'react';
import type { ToastType } from '../components/ui/Toast';

interface Toast {
  id: string;
  message: string;
  type: ToastType;
  title?: string;
  duration?: number;
}

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((
    message: string, 
    type: ToastType = 'info', 
    options?: { title?: string; duration?: number }
  ) => {
    const id = Math.random().toString(36).substr(2, 9);
    const toast: Toast = {
      id,
      message,
      type,
      title: options?.title,
      duration: options?.duration ?? 5000,
    };

    setToasts(prev => [...prev, toast]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  const clearAllToasts = useCallback(() => {
    setToasts([]);
  }, []);

  // Convenience methods
  const success = useCallback((message: string, options?: { title?: string; duration?: number }) => {
    addToast(message, 'success', options);
  }, [addToast]);

  const error = useCallback((message: string, options?: { title?: string; duration?: number }) => {
    addToast(message, 'error', options);
  }, [addToast]);

  const warning = useCallback((message: string, options?: { title?: string; duration?: number }) => {
    addToast(message, 'warning', options);
  }, [addToast]);

  const info = useCallback((message: string, options?: { title?: string; duration?: number }) => {
    addToast(message, 'info', options);
  }, [addToast]);

  return {
    toasts,
    addToast,
    removeToast,
    clearAllToasts,
    success,
    error,
    warning,
    info,
  };
}
