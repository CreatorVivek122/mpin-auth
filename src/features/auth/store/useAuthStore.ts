import * as SecureStore from "expo-secure-store";
import { create } from "zustand";

import { analyticsService } from "../../../services/analytics.service";

interface User {
  id: string;
  email: string;
  name?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,

  setAuth: async (user, token) => {
    // In production, split token into Access (memory) and Refresh (SecureStore)
    await SecureStore.setItemAsync("refresh_token", token);
    analyticsService.identify(user.id, { email: user.email, name: user.name });
    analyticsService.track("login_success");
    set({ user, isAuthenticated: true });
  },

  logout: async () => {
    await SecureStore.deleteItemAsync("refresh_token");
    analyticsService.track("logout");
    analyticsService.reset();
    set({ user: null, isAuthenticated: false });
  },

  initialize: async () => {
    const token = await SecureStore.getItemAsync("refresh_token");
    if (token) {
      // Logic to verify token and fetch user profile would go here
      // For demo, we just set authenticated if token exists
      set({ isAuthenticated: true });
    }
  },
}));
