import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import {
  loginWithCredentials,
  loginWithOAuth,
  registerWithCredentials,
} from '@/services/auth.service';
import type {
  LoginCredentials,
  OAuthProvider,
  RegisterCredentials,
  User,
} from '@/types/auth';

type AuthStatus = 'idle' | 'loading';

type AuthState = {
  token: string | null;
  user: User | null;
  status: AuthStatus;
  error: string | null;
  hasHydrated: boolean;
};

type AuthActions = {
  login: (credentials: LoginCredentials) => Promise<boolean>;
  register: (credentials: RegisterCredentials) => Promise<boolean>;
  loginWithProvider: (provider: OAuthProvider) => Promise<boolean>;
  logout: () => void;
  clearError: () => void;
  setHasHydrated: (value: boolean) => void;
};

export type AuthStore = AuthState & AuthActions;

export const selectIsAuthenticated = (state: AuthStore) =>
  Boolean(state.token && state.user);

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      status: 'idle',
      error: null,
      hasHydrated: false,

      setHasHydrated: (value) => set({ hasHydrated: value }),

      clearError: () => set({ error: null }),

      login: async (credentials) => {
        set({ status: 'loading', error: null });

        try {
          const session = await loginWithCredentials(credentials);
          set({ token: session.token, user: session.user, status: 'idle' });
          return true;
        } catch (error) {
          set({
            status: 'idle',
            error: error instanceof Error ? error.message : 'Login failed.',
          });
          return false;
        }
      },

      register: async (credentials) => {
        set({ status: 'loading', error: null });

        try {
          const session = await registerWithCredentials(credentials);
          set({ token: session.token, user: session.user, status: 'idle' });
          return true;
        } catch (error) {
          set({
            status: 'idle',
            error: error instanceof Error ? error.message : 'Registration failed.',
          });
          return false;
        }
      },

      loginWithProvider: async (provider) => {
        set({ status: 'loading', error: null });

        try {
          const session = await loginWithOAuth(provider);
          set({ token: session.token, user: session.user, status: 'idle' });
          return true;
        } catch (error) {
          set({
            status: 'idle',
            error: error instanceof Error ? error.message : 'OAuth login failed.',
          });
          return false;
        }
      },

      logout: () => {
        set({ token: null, user: null, status: 'idle', error: null });
      },
    }),
    {
      name: 'auth-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        token: state.token,
        user: state.user,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
