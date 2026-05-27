import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { AuthSession } from "@/features/auth/types";
import {
  loginWithMockUser,
  registerMockUser,
  type SessionAuthUser,
} from "@/services/auth/auth-service";

export type AuthStoreState = AuthSession & {
  isLoading: boolean;
  error: string | null;
  sessionUsers: SessionAuthUser[];
  clearError: () => void;
  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string,
  ) => Promise<void>;
  logout: () => void;
};

export const useAuthStore = create<AuthStoreState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      sessionUsers: [],
      clearError: () => set({ error: null }),
      login: async (email, password) => {
        set({ isLoading: true, error: null });

        try {
          const { sessionUsers } = get();
          const user = await loginWithMockUser(
            email,
            password,
            sessionUsers,
          );

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (loginError) {
          set({
            isLoading: false,
            error:
              loginError instanceof Error
                ? loginError.message
                : "Unable to log in.",
          });
        }
      },
      register: async (name, email, password) => {
        set({ isLoading: true, error: null });

        try {
          const user = await registerMockUser(
            name,
            email,
            password,
            get().sessionUsers,
          );

          set((state) => ({
            user: {
              id: user.id,
              name: user.name,
              email: user.email,
            },
            isAuthenticated: true,
            isLoading: false,
            error: null,
            sessionUsers: [...state.sessionUsers, user],
          }));
        } catch (registerError) {
          set({
            isLoading: false,
            error:
              registerError instanceof Error
                ? registerError.message
                : "Unable to register.",
          });
        }
      },
      logout: () =>
        set({
          user: null,
          isAuthenticated: false,
          error: null,
          isLoading: false,
        }),
    }),
    {
      name: "flight-search-platform:auth",
      // Mock-only persistence for session users; this is not production-safe.
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        sessionUsers: state.sessionUsers,
      }),
    },
  ),
);
