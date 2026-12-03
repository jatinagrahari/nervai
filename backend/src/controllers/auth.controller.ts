import type { Request, Response } from "express";
import prisma from "../db/prisma.js";
import bcrypt from "bcrypt";
import {
  registerUserSchema,
  loginUserSchema,
} from "../validators/user.validator.js";
import {
  ApiError,
  ApiResponse,
  asyncHandler,
  getEnv,
  generateToken,
} from "../utils/index.js";
import { Prisma } from "../generated/prisma/client.js";
import crypto from "crypto";
import jwt from "jsonwebtoken";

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
    .clearCookie("accessToken", cookieOptions)
    .clearCookie("refreshToken", cookieOptions)
    .json(new ApiResponse(200, `Logout Success`));
});

const refreshAccessToken = asyncHandler(async (req: Request, res: Response) => {
  const token =
    req.cookies?.refreshToken ||
    req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    throw new ApiError(401, `Unauthorized access`);
  }

  const { refreshTokenSecret } = getEnv();

  let decodedTokenInfo: { userId: string };

  try {
    decodedTokenInfo = jwt.verify(token, refreshTokenSecret) as {
      userId: string;
    };
  } catch {
    throw new ApiError(401, `Invalid or expired refreshToken`);
  }

  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

  const storedToken = await prisma.refreshToken.findUnique({
    where: { tokenHash },
  });

  if (!storedToken) {
    throw new ApiError(401, `Unauthorized access`);
  }

  if (storedToken.expiresAt < new Date()) {
    await prisma.refreshToken.delete({ where: { id: storedToken.id } });
    throw new ApiError(401, `refresh token expired`);
  }

  if (storedToken.userId !== decodedTokenInfo.userId) {
    throw new ApiError(401, `Invalid refresh Token`);
  }

  const deletedToken = await prisma.refreshToken.deleteMany({
    where: { id: storedToken.id },
  });

  if (deletedToken.count === 0) {
    throw new ApiError(401, `refresh token already used `);
  }

  const { accessToken, refreshToken } = await generateToken(
    decodedTokenInfo.userId,
  );

  return res
    .status(200)
    .cookie("accessToken", accessToken, cookieOptions)
    .cookie("refreshToken", refreshToken, cookieOptions)
    .json(new ApiResponse(200, `Tokens refresh success`));
});

const getCurrentUser = asyncHandler(async (req: Request, res: Response) => {
  const fetchedUser = req.user;

  if (!fetchedUser) {
    throw new ApiError(401, `user not found`);
  }

  return res
    .status(200)
    .json(new ApiResponse(200, fetchedUser, `user fetch success`));
});

export { register, login, logout, refreshAccessToken, getCurrentUser };
