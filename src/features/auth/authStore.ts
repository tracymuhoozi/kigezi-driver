import { create } from 'zustand';

import { apiRequest } from '@/features/api';

export type User = {
  phone: string;
  fullName: string;
  email?: string;
};

type AuthState = {
  user: User | null;
  signIn: (phone: string) => void;
  updateProfile: (fullName: string, email?: string) => void;
  signOut: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  signIn: (phone) => set({ user: { phone, fullName: '' } }),
  updateProfile: (fullName, email) => {
    set((state) => (state.user ? { user: { ...state.user, fullName, email } } : state));
    apiRequest('PATCH', '/me', { full_name: fullName, email: email ?? null }).catch(() => {});
  },
  signOut: () => set({ user: null }),
}));