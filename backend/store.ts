/**
 * In-memory store — swap for a real DB for persistence.
 * All data resets on server restart.
 */

import type { User, Session, AssessmentAnswer } from "../shared/api.js";

export interface StoredAssessment {
  id: string;
  userId: string;
  answers: AssessmentAnswer[];
  createdAt: string;
}

const users = new Map<string, User>();
const sessions = new Map<string, Session>();
const assessments = new Map<string, StoredAssessment[]>();

// ─── Users ────────────────────────────────────────────────────────────────────

export function findOrCreateUser(email: string, name?: string): User {
  if (users.has(email)) {
    const u = users.get(email)!;
    if (name && !u.name) u.name = name;
    return u;
  }
  const user: User = { id: crypto.randomUUID(), email, name };
  users.set(email, user);
  return user;
}

export function getUserById(id: string): User | undefined {
  for (const u of users.values()) {
    if (u.id === id) return u;
  }
}

// ─── Sessions ─────────────────────────────────────────────────────────────────

export function createSession(userId: string): Session {
  const session: Session = {
    id: crypto.randomUUID(),
    userId,
    createdAt: new Date().toISOString(),
  };
  sessions.set(session.id, session);
  return session;
}

export function getSession(sessionId: string): Session | undefined {
  return sessions.get(sessionId);
}

export function deleteSession(sessionId: string): void {
  sessions.delete(sessionId);
}

// ─── Assessments ──────────────────────────────────────────────────────────────

export function saveAssessment(userId: string, answers: AssessmentAnswer[]): StoredAssessment {
  const record: StoredAssessment = {
    id: crypto.randomUUID(),
    userId,
    answers,
    createdAt: new Date().toISOString(),
  };
  const list = assessments.get(userId) ?? [];
  list.push(record);
  assessments.set(userId, list);
  return record;
}

export function getLatestAssessment(userId: string): StoredAssessment | undefined {
  const list = assessments.get(userId) ?? [];
  return list[list.length - 1];
}
