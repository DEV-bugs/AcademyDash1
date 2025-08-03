import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, LoginData } from '@shared/schema';
import { apiRequest } from './queryClient';

interface AuthState {
  user: Omit<User, 'password'> | null;
  isAuthenticated: boolean;
  login: (credentials: LoginData) => Promise<void>;
  logout: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (credentials: LoginData) => {
        const response = await apiRequest('POST', '/api/auth/login', credentials);
        const data = await response.json();
        set({ user: data.user, isAuthenticated: true });
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
