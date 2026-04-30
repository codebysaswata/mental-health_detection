import { Router } from "express";
import { z } from "zod";
import { findOrCreateUser, createSession, deleteSession } from "../store.js";
import { requireAuth, AuthRequest } from "../middleware.js";

export const authRouter = Router();

const LoginSchema = z.object({
  email: z.string().email(),
  name: z.string().optional(),
});

// POST /api/auth/login
authRouter.post("/login", (req, res) => {
  const parse = LoginSchema.safeParse(req.body);
  if (!parse.success) {
    res.status(400).json({ error: "Invalid request", details: parse.error.flatten() });
    return;
  }
  const { email, name } = parse.data;
  const user = findOrCreateUser(email, name);
  const session = createSession(user.id);
  res.json({ sessionId: session.id, user });
});

// POST /api/auth/logout
authRouter.post("/logout", requireAuth, (req: AuthRequest, res) => {
  deleteSession(req.sessionId!);
  res.json({ ok: true });
});
