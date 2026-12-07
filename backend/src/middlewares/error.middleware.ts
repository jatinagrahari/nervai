import type {
  Request,
  Response,
  NextFunction,
  ErrorRequestHandler,
} from "express";
import { ApiError } from "../utils/ApiError.js";

const ApiErrorHandler: ErrorRequestHandler = (
  err: Error | ApiError,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      statusCode: err.statusCode,
      success: false,
      message: err.message,
    });
  }
  console.error(err);
  return res
    .status(500)
    .json({
      statusCode: 500,
      success: false,
      message: "Internal server error",
    });
};

export default ApiErrorHandler;
