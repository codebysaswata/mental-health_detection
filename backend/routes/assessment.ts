import { Router } from "express";
import { z } from "zod";
import { requireAuth, AuthRequest } from "../middleware.js";
import { saveAssessment, getLatestAssessment } from "../store.js";
import { QUESTIONS } from "../questions.js";
import { buildAdvice } from "../advice.js";

export const assessmentRouter = Router();

// GET /api/assessment/questions
assessmentRouter.get("/questions", requireAuth, (_req, res) => {
  res.json({ questions: QUESTIONS });
});

const AnswerSchema = z.object({
  questionId: z.string(),
  value: z.union([z.number(), z.string()]),
});

const SubmitSchema = z.object({
  answers: z.array(AnswerSchema).min(1),
});

// POST /api/assessment/submit
assessmentRouter.post("/submit", requireAuth, (req: AuthRequest, res) => {
  const parse = SubmitSchema.safeParse(req.body);
  if (!parse.success) {
    res.status(400).json({ error: "Invalid payload", details: parse.error.flatten() });
    return;
  }
  const assessment = saveAssessment(req.user!.id, parse.data.answers);
  const advice = buildAdvice(assessment);
  res.json({ assessmentId: assessment.id, advice });
});

// GET /api/assessment/latest
assessmentRouter.get("/latest", requireAuth, (req: AuthRequest, res) => {
  const assessment = getLatestAssessment(req.user!.id);
  if (!assessment) {
    res.status(404).json({ error: "No assessment found. Please complete a check-in first." });
    return;
  }
  res.json(buildAdvice(assessment));
});
