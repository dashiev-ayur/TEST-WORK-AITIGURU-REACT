import axios from "axios";
import { APP_CONFIG } from "@/shared/config/env";

const baseURL = APP_CONFIG.apiUrl.replace(/\/+$/, "");

export const httpRaw = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

export const http = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});
