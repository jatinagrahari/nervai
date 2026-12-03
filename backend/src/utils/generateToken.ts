import { ApiError } from "./ApiError.js";
import jwt from "jsonwebtoken";
import prisma from "../db/prisma.js";
import crypto from "crypto";
import { getEnv } from "./env.js";

export const generateToken = async (userId: string) => {
  try {
    const {
      accessTokenSecret,
      accessTokenExpiry,
      refreshTokenSecret,
      refreshTokenExpiry,
    } = getEnv();

    const accessToken = jwt.sign({ userId }, accessTokenSecret, {
      expiresIn: accessTokenExpiry,
    });

    const refreshToken = jwt.sign({ userId }, refreshTokenSecret, {
      expiresIn: refreshTokenExpiry,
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
    console.log(error);

    throw new ApiError(500, `Failed to generate token`);
  }
};
