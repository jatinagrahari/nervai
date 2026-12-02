import type { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError.js";
import jwt from "jsonwebtoken";
import prisma from "../db/prisma.js";

export const verifyJwt = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token =
      req.cookies?.accessToken ||
      req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      throw new ApiError(401, `Unauthorized access`);
    }
    const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET;

    if (!accessTokenSecret) {
      throw new ApiError(500, `Internal Server Error`);
    }

    const decodedTokenInfo = jwt.verify(token, accessTokenSecret) as {
      userId: string;
    };

    const user = await prisma.user.findUnique({
      where: { id: decodedTokenInfo?.userId },
      omit: { password: true },
    });

    if (!user) {
      throw new ApiError(401, `Unauthorized access`);
    }

    req.user = user;
    next();
  } catch (error) {
    if (error instanceof Error) {
      throw new ApiError(401, error.message || `Invalid access Token`);
    }
    throw new ApiError(401, `Invalid access Token`);
  }
};
