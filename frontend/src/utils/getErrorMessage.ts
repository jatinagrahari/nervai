import { isAxiosError } from "axios";

type ApiErrorResponse = {
  statusCode: number;
  message: string;
  success: boolean;
};

export const getErrorMessage = (error: unknown): string => {
  if (isAxiosError<ApiErrorResponse>(error)) {
    return error.response?.data?.message ?? "something went wrong";
  }
  return `something went wrong`;
};
