import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useEffect, useState } from 'react';
import apiService, { User } from '../services/apiService';

interface UseCurrentUserReturn {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  refreshUser: () => Promise<void>;
}

/**
 * Hook to manage current user state
 * Automatically refreshes user data when the screen is focused
 */
export function useCurrentUser(): UseCurrentUserReturn {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const loadUser = useCallback(async () => {
    try {
      setLoading(true);
      const authenticated = await apiService.isAuthenticated();
      setIsAuthenticated(authenticated);
      
      if (authenticated) {
        const currentUser = await apiService.getCurrentUser();
        setUser(currentUser);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error('Failed to load user:', error);
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshUser = useCallback(async () => {
    await loadUser();
  }, [loadUser]);

  // Load user on mount
  useEffect(() => {
    loadUser();
  }, [loadUser]);

  // Refresh user data when screen is focused (but not on every render)
  useFocusEffect(
    useCallback(() => {
      // Only refresh if we don't have user data or if specifically requested
      if (!user) {
        loadUser();
      }
    }, [loadUser, user])
  );

  return {
    user,
    loading,
    isAuthenticated,
    refreshUser,
  };
}

/**
 * Hook to get just the authentication status
 * Lighter weight version when you don't need full user data
 */
export function useAuthStatus(): { isAuthenticated: boolean; loading: boolean } {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    try {
      setLoading(true);
      const authenticated = await apiService.isAuthenticated();
      setIsAuthenticated(authenticated);
    } catch (error) {
      console.error('Failed to check auth status:', error);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Remove useFocusEffect to prevent constant re-checking that causes flickering
  // Only check auth status once on mount, not on every focus change

  return { isAuthenticated, loading };
}