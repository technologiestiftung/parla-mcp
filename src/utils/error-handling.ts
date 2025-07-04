import axios from "axios";

export function formatError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return `Request failed with status ${error.response?.status}: ${error.response?.data?.detail || error.response?.data?.message || error.message}`;
  }
  return error instanceof Error ? error.message : 'Unknown error';
}

export function formatAxiosError(error: any): string {
  return `Request failed with status code ${error.response?.status}. ${error.response?.data?.detail || error.response?.data?.message || error.message}`;
} 