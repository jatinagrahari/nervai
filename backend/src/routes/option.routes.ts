import { Router } from "express";
import { verifyJwt } from "../middlewares/verifyJwt.middleware.js";
import { getOptions } from "../controllers/option.controller.js";

const optionRouter = Router();

optionRouter.route("/").get(verifyJwt, getOptions);

export default optionRouter;
