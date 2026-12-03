import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import prisma from "../db/prisma.js";
import bcrypt from "bcrypt";
import {
  registerUserSchema,
  loginUserSchema,
} from "../validators/user.validator.js";
import { Prisma } from "../generated/prisma/client.js";
import { generateToken } from "../utils/generateToken.js";
import crypto from "crypto";

const cookieOptions = {
  httpOnly: true,
  // secure: true, // use when the code in production
  secure: false,
};

const register = asyncHandler(async (req: Request, res: Response) => {
  const result = registerUserSchema.safeParse(req.body);

  if (!result.success) {
    throw new ApiError(400, result.error.issues[0]?.message || "Invalid Input");
  }

  const { email, fullName, password } = result.data;

  const existingUser = await prisma.user.findFirst({
    where: { email },
  });

  if (existingUser) {
    throw new ApiError(409, `User already registered`);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const user = await prisma.user.create({
      data: {
        fullName,
        email,
        password: hashedPassword,
      },
      omit: { password: true },
    });
    return res
      .status(201)
      .json(new ApiResponse(201, user, `account created successfully`));
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new ApiError(409, "User already registered");
    }
    throw error;
  }
});

const login = asyncHandler(async (req: Request, res: Response) => {
  const result = loginUserSchema.safeParse(req.body);
  if (!result.success) {
    throw new ApiError(400, result.error.issues[0]?.message || "Invalid Input");
  }

  const { email, password } = result.data;

  const existingUser = await prisma.user.findFirst({
    where: { email },
  });

  if (!existingUser) {
    throw new ApiError(401, `Invalid Credentials`);
  }

  const isPasswordValid = await bcrypt.compare(password, existingUser.password);

  if (!isPasswordValid) {
    throw new ApiError(401, `Invalid Credentials`);
  }

  const tokens = await generateToken(existingUser.id);

  const { refreshToken, accessToken } = tokens;

  const { password: _, ...safeUser } = existingUser;

  return res
    .status(200)
    .cookie("accessToken", accessToken, cookieOptions)
    .cookie("refreshToken", refreshToken, cookieOptions)
    .json(new ApiResponse(200, safeUser, `User Logged in Successfully`));
});

const logout = asyncHandler(async (req: Request, res: Response) => {
  const token = req.cookies?.refreshToken;

  if (!token) {
    throw new ApiError(401, `Unauthorized access`);
  }

  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

  await prisma.refreshToken.deleteMany({ where: { tokenHash } });

  return res
    .status(200)
    .clearCookie("acceessToken", cookieOptions)
    .clearCookie("refreshToken", cookieOptions)
    .json(new ApiResponse(200, `Logout Success`));
});

const refreshAccessToken = asyncHandler(
  async (req: Request, res: Response) => {},
);

export { register, login, logout, refreshAccessToken };
