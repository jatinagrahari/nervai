import { ApiError } from "./ApiError.js";
import type { SignOptions } from "jsonwebtoken";

export const getEnv = () => {
  const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET;
  const refreshTokenSecret = process.env.REFRESH_TOKEN_SECRET;
  const accessTokenExpiry = process.env.ACCESS_TOKEN_EXPIRY;
  const refreshTokenExpiry = process.env.REFRESH_TOKEN_EXPIRY;

  if (
    !(
      refreshTokenSecret &&
      accessTokenSecret &&
      accessTokenExpiry &&
      refreshTokenExpiry
    )
  ) {
    throw new ApiError(500, `Missing token env variables`);
  }

  return {
    accessTokenSecret,
    accessTokenExpiry: accessTokenExpiry as NonNullable<
      SignOptions["expiresIn"]
    >,
    refreshTokenSecret,
    refreshTokenExpiry: refreshTokenExpiry as NonNullable<
      SignOptions["expiresIn"]
    >,
  };
};
