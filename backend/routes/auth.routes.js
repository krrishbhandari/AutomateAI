import { Router } from "express";
import authController from "../controllers/auth.controller.js";
import protect from "../middleware/protect.js";

const { login, logOut, me } = authController;

const authRouter = Router();

authRouter.post("/login", login);
authRouter.post("/logout", logOut);
authRouter.get("/me", protect, me);

export default authRouter;