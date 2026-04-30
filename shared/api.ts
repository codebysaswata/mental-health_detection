// ─── User & Session ───────────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface Session {
  id: string;
  userId: string;
  createdAt: string;
}

// ─── Assessment ───────────────────────────────────────────────────────────────

export interface AssessmentQuestion {
  id: string;
  text: string;
  type: "scale";
  min?: number;
  max?: number;
  labels?: string[];
}

export interface AssessmentAnswer {
  questionId: string;
  value: number | string;
}

export interface AssessmentResult {
  id: string;
  userId: string;
  answers: AssessmentAnswer[];
  createdAt: string;
}

// ─── Advice ───────────────────────────────────────────────────────────────────

export interface AdviceResponse {
  summary: {
    severity: "low" | "moderate" | "high";
    moodScore: number;
    anxietyScore: number;
  };
  recommendations: string[];
}
