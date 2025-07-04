import axios from "axios";
import { API_BASE_URL, DEFAULT_TIMEOUT, DEFAULT_HEADERS } from "../config/constants.js";

// Create axios instance with default config
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: DEFAULT_TIMEOUT,
  headers: DEFAULT_HEADERS,
}); 