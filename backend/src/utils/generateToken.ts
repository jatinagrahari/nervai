import { ApiError } from "../utils/ApiError.js";
import jwt from "jsonwebtoken";
import prisma from "../db/prisma.js";
import crypto from "crypto";

export const generateToken = async (userId: string) => {
  try {
    const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET;
    const refreshTokenSecret = process.env.REFRESH_TOKEN_SECRET;

    let accessToken: string = "";
    let refreshToken: string = "";

    if (!(refreshTokenSecret && accessTokenSecret)) {
      throw new ApiError(500, `Internal Server Error`);
    }

    accessToken = jwt.sign({ userId }, accessTokenSecret, {
      expiresIn: "1d",
    });

    refreshToken = jwt.sign({ userId }, refreshTokenSecret, {
      expiresIn: "15d",
    });

    const tokenHash = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    const expiry = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000);

    const tokenData = await prisma.refreshToken.create({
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
