import { Router } from "express";
import { verifyJwt } from "../middlewares/verifyJwt.middleware.js";
import {
  createConversation,
  deleteConversation,
  getAllConversations,
  getConversation,
} from "../controllers/conversation.controller.js";

const conversationRouter = Router();

conversationRouter.route("/").get(verifyJwt, getAllConversations);
conversationRouter.route("/").post(verifyJwt, createConversation);
conversationRouter.route("/:conversationId").get(verifyJwt, getConversation);
conversationRouter
  .route("/:conversationId")
  .delete(verifyJwt, deleteConversation);

export default conversationRouter;
