import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  AUTH_PERSIST_KEY,
  createAuthPersistStorage,
  readRawPersistedAuth,
} from "@/shared/stores/authStorage";

export { AUTH_PERSIST_KEY } from "@/shared/stores/authStorage";

export type AuthTokens = {
  accessToken: string | null;
  refreshToken: string | null;
};

type AuthPersistTarget = "local" | "session" | null;

type AuthState = AuthTokens & {
  persistTarget: AuthPersistTarget;
  setTokens: (
    accessToken: string,
    refreshToken: string,
    persistTarget: "local" | "session",
  ) => void;
  setAccessToken: (accessToken: string | null) => void;
  setRefreshToken: (refreshToken: string | null) => void;
  clearTokens: () => void;
};

function readPersistedTokens(): AuthTokens | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = readRawPersistedAuth(AUTH_PERSIST_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as {
      state?: Partial<AuthTokens>;
    };
    if (!parsed.state) {
      return null;
    }
    return {
      accessToken: parsed.state.accessToken ?? null,
      refreshToken: parsed.state.refreshToken ?? null,
    };
  } catch {
    return null;
  }
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      persistTarget: null,
      setTokens: (accessToken, refreshToken, persistTarget) =>
        set({ accessToken, refreshToken, persistTarget }),
      setAccessToken: (accessToken) => set({ accessToken }),
      setRefreshToken: (refreshToken) => set({ refreshToken }),
      clearTokens: () =>
        set({
          accessToken: null,
          refreshToken: null,
          persistTarget: null,
        }),
    }),
    {
      name: AUTH_PERSIST_KEY,
      storage: createJSONStorage(() => createAuthPersistStorage()),
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        persistTarget: state.persistTarget,
      }),
    },
  ),
);

export function getAccessToken(): string | null {
  if (useAuthStore.persist.hasHydrated()) {
    return useAuthStore.getState().accessToken;
  }
  return readPersistedTokens()?.accessToken ?? null;
}

export function getRefreshToken(): string | null {
  if (useAuthStore.persist.hasHydrated()) {
    return useAuthStore.getState().refreshToken;
  }
  return readPersistedTokens()?.refreshToken ?? null;
}

export function setAccessToken(accessToken: string | null): void {
  useAuthStore.getState().setAccessToken(accessToken);
}

export function setRefreshToken(refreshToken: string | null): void {
  useAuthStore.getState().setRefreshToken(refreshToken);
}

export function setLoginTokens(
  accessToken: string,
  refreshToken: string,
  persistTarget: "local" | "session",
): void {
  useAuthStore.getState().setTokens(accessToken, refreshToken, persistTarget);
}

export function clearTokens(): void {
  useAuthStore.getState().clearTokens();
}

/** Есть ли сессия: достаточно access или refresh (после истечения access refresh восстановит). */
export function isAuthenticated(): boolean {
  return Boolean(getAccessToken() || getRefreshToken());
}
