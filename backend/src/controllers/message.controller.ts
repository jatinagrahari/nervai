import type { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import {
  sendMessageSchema,
  type SendMessageInput,
} from "../validators/message.validator.js";
import {
  conversationIdSchema,
  updateOptionsSchema,
  type UpdateOptionsInput,
} from "../validators/conversation.validator.js";
import prisma from "../db/prisma.js";

const sendMessage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) {
    throw new ApiError(400, `User not found`);
  }

  const bodyResult = sendMessageSchema.safeParse(req.body);
  const paramsConversationId = conversationIdSchema.safeParse(
    req.params.conversationId,
  );

  if (!bodyResult.success) {
    throw new ApiError(
      400,
      bodyResult.error.issues[0]?.message || "Invalid Input",
    );
  }

  if (!paramsConversationId.success) {
    throw new ApiError(400, `Invalid conversation Id`);
  }

  const { content } = bodyResult.data;
  const conversationId = paramsConversationId.data;

  const fetchConversation = await prisma.conversation.findFirst({
    where: { id: conversationId },
  });

  if (!fetchConversation) {
    throw new ApiError(401, `Conversation does not exist`);
  }

  if (fetchConversation.userId !== req.user.id) {
    throw new ApiError(400, `Unauthorized access`);
  }
});

const getMessages = asyncHandler(async (req: Request, res: Response) => {});

export { sendMessage, getMessages };
