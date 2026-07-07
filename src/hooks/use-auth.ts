import { useAuthStore, selectIsAuthenticated } from '@/stores/auth-store';

export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const status = useAuthStore((state) => state.status);
  const error = useAuthStore((state) => state.error);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);
  const loginWithProvider = useAuthStore((state) => state.loginWithProvider);
  const logout = useAuthStore((state) => state.logout);
  const clearError = useAuthStore((state) => state.clearError);

  return {
    user,
    token,
    status,
    error,
    hasHydrated,
    isAuthenticated,
    isLoading: status === 'loading',
    login,
    register,
    loginWithProvider,
    logout,
    clearError,
  };
}
