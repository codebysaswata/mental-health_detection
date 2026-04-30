import { Request, Response, NextFunction } from "express";
import { getSession, getUserById } from "./store.js";
import type { User } from "../shared/api.js";

export interface AuthRequest extends Request {
  user?: User;
  sessionId?: string;
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const sessionId = req.headers["x-session-id"] as string | undefined;
  if (!sessionId) {
    res.status(401).json({ error: "Missing session ID" });
    return;
  }
  const session = getSession(sessionId);
  if (!session) {
    res.status(401).json({ error: "Invalid or expired session" });
    return;
  }
  const user = getUserById(session.userId);
  if (!user) {
    res.status(401).json({ error: "User not found" });
    return;
  }
  req.user = user;
  req.sessionId = sessionId;
  next();
}
