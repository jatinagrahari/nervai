import type { Request, Response, NextFunction, RequestHandler } from "express";

const asyncHandler = (responseHandler: RequestHandler): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(responseHandler(req, res, next)).catch((error) =>
      next(error),
    );
  };
};

export { asyncHandler };
