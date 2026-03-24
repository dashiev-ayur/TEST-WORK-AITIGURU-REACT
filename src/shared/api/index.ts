export { http, httpRaw } from "@/shared/api/http";

export {
  type AuthUser,
  type LoginBody,
  type LoginResponse,
  type RefreshBody,
  type RefreshResponse,
  getMe,
  login,
  refreshSession,
} from "@/shared/api/auth";

export {
  type DummyJsonProduct,
  type GetProductsParams,
  type ProductsListResponse,
  getProducts,
} from "@/shared/api/products";
