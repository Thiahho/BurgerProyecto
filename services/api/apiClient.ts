// services/api/apiClient.ts
import axios from "axios";

export const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:5277";

const apiClient = axios.create({ baseURL: API_BASE_URL });

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const getFullApiUrl = (relativePath?: string) =>
  relativePath ? `${API_BASE_URL}${relativePath}` : "";

export const getProductsImageUrl = (productId: string) =>
  `${API_BASE_URL}/api/public/products/${productId}/image`;

export default apiClient;
