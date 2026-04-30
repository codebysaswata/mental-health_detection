import { Router } from "express";
import { requireAuth, AuthRequest } from "../middleware.js";

export const userRouter = Router();

// GET /api/user
userRouter.get("/", requireAuth, (req: AuthRequest, res) => {
  res.json({ user: req.user });
});
