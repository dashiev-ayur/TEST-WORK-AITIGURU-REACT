import { http } from "@/shared/api/http";
import {
  refreshTokens,
  type RefreshTokensResult,
} from "@/shared/api/tokenRefresh";
import { getRefreshToken, setLoginTokens } from "@/shared/stores/authStore";

export type LoginBody = {
  username: string;
  password: string;
  expiresInMins?: number;
};

export type LoginResponse = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
};

export type RefreshBody = {
  refreshToken?: string;
  expiresInMins?: number;
};

export type RefreshResponse = RefreshTokensResult;

export type AuthUser = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
};

export async function login(
  body: LoginBody & { remember?: boolean },
): Promise<LoginResponse> {
  const { remember, ...apiBody } = body;
  const { data } = await http.post<LoginResponse>("/auth/login", apiBody);
  setLoginTokens(
    data.accessToken,
    data.refreshToken,
    remember === true ? "local" : "session",
  );
  return data;
}

export async function refreshSession(body?: RefreshBody): Promise<RefreshResponse> {
  const refreshToken = body?.refreshToken ?? getRefreshToken();
  if (!refreshToken) {
    throw new Error("No refresh token");
  }
  return refreshTokens({
    refreshToken,
    ...(body?.expiresInMins !== undefined
      ? { expiresInMins: body.expiresInMins }
      : {}),
  });
}

export async function getMe(): Promise<AuthUser> {
  const { data } = await http.get<AuthUser>("/auth/me");
  return data;
}
