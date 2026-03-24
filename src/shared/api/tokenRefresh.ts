import { httpRaw } from "@/shared/api/httpClient";
import {
  clearTokens,
  getRefreshToken,
  setAccessToken,
  setRefreshToken,
} from "@/shared/stores/authStore";

export type RefreshTokensResult = {
  accessToken: string;
  refreshToken: string;
};

export type RefreshTokensParams = {
  refreshToken: string;
  expiresInMins?: number;
};

/**
 * Один запрос refresh и запись токенов в store — используется интерцептором и `refreshSession`.
 */
export async function refreshTokens(
  params: RefreshTokensParams,
): Promise<RefreshTokensResult> {
  const body: Record<string, string | number> = {
    refreshToken: params.refreshToken,
  };
  if (params.expiresInMins !== undefined) {
    body.expiresInMins = params.expiresInMins;
  }
  const { data } = await httpRaw.post<RefreshTokensResult>("/auth/refresh", body);
  setAccessToken(data.accessToken);
  setRefreshToken(data.refreshToken);
  return data;
}

let refreshPromise: Promise<string> | null = null;

/** Дедупликация параллельных 401 — одна цепочка refresh на все повторы. */
export function getOrRefreshAccessToken(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const refreshToken = getRefreshToken();
      if (!refreshToken) {
        throw new Error("No refresh token");
      }
      const { accessToken } = await refreshTokens({ refreshToken });
      return accessToken;
    })()
      .catch((err: unknown) => {
        clearTokens();
        throw err;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}
