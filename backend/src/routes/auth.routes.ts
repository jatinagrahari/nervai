import { Router } from "express";
import {
  getCurrentUser,
  login,
  logout,
  refreshAccessToken,
  register,
} from "../controllers/auth.controller.js";
import { verifyJwt } from "../middlewares/verifyJwt.middleware.js";

const authRouter: Router = Router();

authRouter.route("/register").post(register);
authRouter.route("/login").post(login);
authRouter.route("/logout").post(logout);
authRouter.route("/refresh-token").post(refreshAccessToken);
authRouter.route("/me").get(verifyJwt, getCurrentUser);

export default authRouter;
