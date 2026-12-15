import { api } from "../lib/axios";
import type { ApiResponse } from "../types/api.types";
import type { Option } from "../types/option.types";

export const getOptions = async () => {
  const response = await api.get<ApiResponse<Option[]>>("/options");
  return response.data.data;
};
