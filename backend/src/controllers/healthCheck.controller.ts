import type { Request, Response } from "express";
import prisma from "../db/prisma.js";

export const dbHealthCheck = async () => {
  const users = await prisma.user.count();
  console.log("DB connected. Users:", users);
};

const getHealthStatus = async (req: Request, res: Response) => {
  return res.status(200).json({
    status: "ok",
  });
};

export { getHealthStatus };
