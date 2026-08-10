import axios, { type AxiosRequestConfig } from "axios";
import { axiosClient } from "./axios";
import type { ApiErrorResponse, ApiResponse } from "@/types";

export class ApiClientError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code?: string,
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

export async function apiRequest<T>(config: AxiosRequestConfig) {
  try {
    const response = await axiosClient.request<ApiResponse<T>>(config);
    return response.data.data;
  } catch (error) {
    if (axios.isAxiosError<ApiErrorResponse>(error)) {
      throw new ApiClientError(
        error.response?.data.message || "The request could not be completed.",
        error.response?.status || 500,
        error.response?.data.code,
      );
    }

    throw error;
  }
}
