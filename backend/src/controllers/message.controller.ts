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
import { checkOptionsConflicts } from "../utils/checkOptionConflicts.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { getLlmReply } from "../services/llm.service.js";
import { buildSystemPrompt } from "../utils/buildSystemPrompt.js";
import type { ChatCompletionMessageParam } from "groq-sdk/resources/chat.mjs";
import { Role } from "../generated/prisma/enums.js";

const sendMessage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) {
    throw new ApiError(401, `Unauthorized`);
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

  const conversation = await prisma.conversation.findFirst({
    where: { id: conversationId, userId: req.user.id },
    include: {
      messages: {
        orderBy: { createdAt: "desc" },
        take: 20,
      },
    },
  });

  if (!conversation) {
    throw new ApiError(404, `Conversation does not exist`);
  }

  const systemPrompt = buildSystemPrompt(
    conversation.optionIds,
    conversation.customInstruction,
  );

  const history = conversation.messages.reverse().map(
    (message): ChatCompletionMessageParam => ({
      role: message.role === Role.USER ? "user" : "assistant",
      content: message.content,
    }),
  );

  const messages: ChatCompletionMessageParam[] = [
    {
      role: "system",
      content: systemPrompt,
    },
    ...history,
    {
      role: "user",
      content: content,
    },
  ];

  const llmResponse = await getLlmReply(messages);

  if (!llmResponse.reply) {
    throw new ApiError(502, `Something went wrong`);
  }

  const now = new Date();

  const [userMessage, assistantMessage, usageLog] = await prisma.$transaction([
    prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: "USER",
        content: content,
        createdAt: now,
      },
    }),
    prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: "ASSISTANT",
        content: llmResponse.reply,
        createdAt: new Date(now.getTime() + 1),
      },
    }),
    prisma.usageLog.create({
      data: {
        userId: req.user.id,
        model: llmResponse.model,
        inputTokens: llmResponse.inputTokens,
        outputTokens: llmResponse.outputTokens,
        cost: 0,
      },
    }),
  ]);

  return res.status(201).json(
    new ApiResponse(
      201,
      {
        userMessage,
        assistantMessage,
        usage: {
          inputTokens: usageLog.inputTokens,
          outputTokens: usageLog.outputTokens,
          model: usageLog.model,
        },
      },
      `Message sent successfully`,
    ),
  );
});

const getMessages = asyncHandler(async (req: Request, res: Response) => {});

const updateConversationOptions = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ApiError(401, `Unauthorized`);
    }

    const paramsConversationId = conversationIdSchema.safeParse(
      req.params.conversationId,
    );

    if (!paramsConversationId.success) {
      throw new ApiError(400, `Invalid Conversation Id`);
    }

    const conversationId = paramsConversationId.data;

    const optionsResult = updateOptionsSchema.safeParse(req.body);

    if (!optionsResult.success) {
      throw new ApiError(
        400,
        optionsResult.error.issues[0]?.message || `Invalid options`,
      );
    }

    const { optionIds, customInstruction } = optionsResult.data;

    checkOptionsConflicts(optionIds);

    const conversation = await prisma.conversation.findFirst({
      where: { id: conversationId, userId: req.user.id },
    });

    if (!conversation) {
      throw new ApiError(404, `Conversation does not exist`);
    }

    const updatedConversation = await prisma.conversation.update({
      where: { id: conversationId },
      data: {
        optionIds: optionIds,
        customInstruction: customInstruction || null,
      },
    });

    return res.status(200).json(
      new ApiResponse(
        200,
        {
          id: updatedConversation.id,
          optionIds: updatedConversation.optionIds,
          customInstruction: updatedConversation.customInstruction,
        },
        `Options updated successfully`,
      ),
    );
  },
);

export { sendMessage, getMessages, updateConversationOptions };
