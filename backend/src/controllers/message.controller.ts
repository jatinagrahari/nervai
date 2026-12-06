import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";

const sendMessage = asyncHandler(async (req: Request, res: Response) => {});

const getMessages = asyncHandler(async (req: Request, res: Response) => {});

export { sendMessage, getMessages };
