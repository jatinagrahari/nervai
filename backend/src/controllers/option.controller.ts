import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { INSTRUCTION_OPTIONS } from "../constants/options.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const getOptions = asyncHandler(async (req: Request, res: Response) => {
  const publicOptions = INSTRUCTION_OPTIONS.map(
    ({ prompt: _prompt, ...rest }) => rest,
  );

  return res
    .status(200)
    .json(new ApiResponse(200, publicOptions, `options fetched successfully`));
});
