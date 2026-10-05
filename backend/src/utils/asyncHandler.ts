import type { Request, Response, NextFunction, RequestHandler } from "express";

const AsyncHandler = (responseHandler: RequestHandler): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(responseHandler(req, res, next)).catch((error) =>
      next(error),
    );
  };
};

export { AsyncHandler };
