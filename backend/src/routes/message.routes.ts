import { Router } from "express";
import { verifyJwt } from "../middlewares/verifyJwt.middleware.js";
import {
  getMessages,
  sendMessage,
  updateConversationOptions,
} from "../controllers/message.controller.js";

const messageRouter = Router();

messageRouter.route("/:conversationId").get(verifyJwt, getMessages);
messageRouter.route("/:conversationId").post(verifyJwt, sendMessage);
messageRouter
  .route("/:conversationId/options")
  .patch(verifyJwt, updateConversationOptions);

export default messageRouter;
