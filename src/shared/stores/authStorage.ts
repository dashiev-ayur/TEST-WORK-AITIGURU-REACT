import type { StateStorage } from "zustand/middleware";

export const AUTH_PERSIST_KEY = "aitiguru-auth";

type PersistedAuthSlice = {
  accessToken?: string | null;
  refreshToken?: string | null;
  persistTarget?: "local" | "session" | null;
};

function migrateRawIfNeeded(
  raw: string,
  fromSession: boolean,
): string {
  try {
    const parsed = JSON.parse(raw) as { state?: PersistedAuthSlice };
    if (!parsed.state) {
      return raw;
    }
    const hasTokens = Boolean(
      parsed.state.accessToken || parsed.state.refreshToken,
    );
    if (hasTokens && parsed.state.persistTarget === undefined) {
      parsed.state.persistTarget = fromSession ? "session" : "local";
      return JSON.stringify(parsed);
    }
    return raw;
  } catch {
    return raw;
  }
}

/** Сырые данные persist: приоритет у session (вкладка), иначе local (запомнить). */
export function readRawPersistedAuth(name: string): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  const s = sessionStorage.getItem(name);
  const l = localStorage.getItem(name);
  if (s && l) {
    return migrateRawIfNeeded(s, true);
  }
  if (s) {
    return migrateRawIfNeeded(s, true);
  }
  if (l) {
    return migrateRawIfNeeded(l, false);
  }
  return null;
}

export function createAuthPersistStorage(): StateStorage {
  return {
    getItem: (name) => readRawPersistedAuth(name),
    setItem: (name, value) => {
      try {
        const parsed = JSON.parse(value) as { state?: PersistedAuthSlice };
        const target = parsed.state?.persistTarget;
        const hasTokens = Boolean(
          parsed.state?.accessToken || parsed.state?.refreshToken,
        );
        if (!hasTokens && (target === null || target === undefined)) {
          sessionStorage.removeItem(name);
          localStorage.removeItem(name);
          return;
        }
        const store: "local" | "session" = target === "local" ? "local" : "session";
        if (store === "local") {
          localStorage.setItem(name, value);
          sessionStorage.removeItem(name);
        } else {
          sessionStorage.setItem(name, value);
          localStorage.removeItem(name);
        }
      } catch {
        sessionStorage.removeItem(name);
        localStorage.removeItem(name);
      }
    },
    removeItem: (name) => {
      sessionStorage.removeItem(name);
      localStorage.removeItem(name);
    },
  };
}
