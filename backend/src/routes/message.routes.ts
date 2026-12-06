import { Router } from "express";
import { verifyJwt } from "../middlewares/verifyJwt.middleware.js";
import { getMessages, sendMessage } from "../controllers/message.controller.js";

const messageRouter = Router();

messageRouter.route("/:conversationId").get(verifyJwt, getMessages);
messageRouter.route("/:conversationId").post(verifyJwt, sendMessage);

export default messageRouter;
