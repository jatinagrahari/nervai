import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import prisma from "../db/prisma.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { decryptText } from "../utils/encryption.js";

const createConversation = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, `Unauthorized`);

  const conversation = await prisma.conversation.create({
    data: { userId: req.user.id },
  });

  return res
    .status(201)
    .json(new ApiResponse(201, conversation, `conversation created`));
});

const getAllConversations = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user) throw new ApiError(401, `Unauthorized`);

    const conversations = await prisma.conversation.findMany({
      where: {
        userId: req.user.id,
      },
      select: {
        id: true,
        title: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: {
        updatedAt: "desc",
      },
    });

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          conversations,
          `All conversation fetched successfully`,
        ),
      );
  },
);

const getConversation = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, `Unauthorized`);

  const conversationId = req.params?.conversationId;

  if (typeof conversationId !== "string")
    throw new ApiError(400, `Invalid conversation id`);

  const conversation = await prisma.conversation.findFirst({
    where: { id: conversationId, userId: req.user.id },
    include: {
      messages: {
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!conversation) {
    throw new ApiError(404, `Conversation not found`);
  }

  const decryptedMessages = conversation.messages.map((message) => ({
    ...message,
    content: decryptText(message.content),
  }));

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { ...conversation, messages: decryptedMessages },
        `conversation fetch success`,
      ),
    );
});

const deleteConversation = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw new ApiError(401, `Unauthorized`);

  const conversationId = req.params?.conversationId;

  if (typeof conversationId !== "string")
    throw new ApiError(401, `Invalid conversation id`);

  const result = await prisma.conversation.deleteMany({
    where: { id: conversationId, userId: req.user.id },
  });

  if (result.count === 0) {
    throw new ApiError(404, `conversation not found`);
  }

  return res.status(200).json(new ApiResponse(200, `Conversation deleted`));
});

export {
  createConversation,
  getAllConversations,
  getConversation,
  deleteConversation,
};
