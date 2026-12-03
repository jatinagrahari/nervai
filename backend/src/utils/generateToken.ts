import { ApiError } from "../utils/ApiError.js";
import jwt, { type SignOptions } from "jsonwebtoken";
import prisma from "../db/prisma.js";
import crypto from "crypto";

export const generateToken = async (userId: string) => {
  try {
    const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET;
    const refreshTokenSecret = process.env.REFRESH_TOKEN_SECRET;
    const acceessTokenExpiry = process.env.ACCESS_TOKEN_EXPIRY;
    const refreshTokenExpiry = process.env.REFRESH_TOKEN_EXPIRY;

    if (
      !(
        refreshTokenSecret &&
        accessTokenSecret &&
        acceessTokenExpiry &&
        refreshTokenExpiry
      )
    ) {
      throw new ApiError(500, `Internal Server Error`);
    }

    const accessToken = jwt.sign({ userId }, accessTokenSecret, {
      expiresIn: acceessTokenExpiry as NonNullable<SignOptions["expiresIn"]>,
    });

    const refreshToken = jwt.sign({ userId }, refreshTokenSecret, {
      expiresIn: refreshTokenExpiry as NonNullable<SignOptions["expiresIn"]>,
    });

    const tokenHash = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    const expiry = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000);

    await prisma.refreshToken.create({
      data: {
        userId,
        tokenHash,
        expiresAt: expiry,
      },
    });

    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(500, `Failed to generate token`);
  }
};
