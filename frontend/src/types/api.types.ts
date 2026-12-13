export interface ApiResponse<T> {
  statusCode: string;
  data: T;
  message: string;
  success: boolean;
}
