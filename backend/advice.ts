import type { AssessmentAnswer, AdviceResponse } from "../shared/api.js";
import type { StoredAssessment } from "./store.js";

function avg(scores: number[]): number {
  if (!scores.length) return 0;
  return Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10;
}

function get(answers: AssessmentAnswer[], id: string): number {
  const a = answers.find((a) => a.questionId === id);
  return typeof a?.value === "number" ? a.value : 0;
}

export function buildAdvice(assessment: StoredAssessment): AdviceResponse {
  const { answers } = assessment;

  const mood = get(answers, "mood");
  const anxiety = get(answers, "anxiety");
  const sleep = get(answers, "sleep");
  const concentration = get(answers, "concentration");
  const social = get(answers, "social");
  const energy = get(answers, "energy");

  const positiveScore = avg([mood, sleep, concentration, social, energy]);
  const wellbeing = avg([positiveScore, 6 - anxiety]);

  const severity: AdviceResponse["summary"]["severity"] =
    wellbeing >= 3.5 ? "low" : wellbeing >= 2.5 ? "moderate" : "high";

  const recommendations: string[] = [];

  if (mood <= 2)
    recommendations.push("Your mood seems low. Try scheduling one small enjoyable activity each day — even a 10-minute walk or a favourite podcast.");
  else if (mood === 3)
    recommendations.push("Your mood is neutral. Keeping a short gratitude journal (3 things per day) can gently lift your baseline over time.");

  if (anxiety >= 4) {
    recommendations.push("High anxiety detected. Box breathing (inhale 4s, hold 4s, exhale 4s, hold 4s) repeated 4–5 times can calm your nervous system quickly.");
    recommendations.push("Consider speaking to a counsellor at your campus mental health centre — early support makes a big difference.");
  } else if (anxiety === 3) {
    recommendations.push("Moderate stress is common in student life. The Pomodoro technique (25 min focused work + 5 min break) can reduce overwhelm.");
  }

  if (sleep <= 2)
    recommendations.push("Poor sleep strongly affects mood and learning. Aim for a consistent sleep/wake time and avoid screens 30 minutes before bed.");
  else if (sleep === 3)
    recommendations.push("Fair sleep. Limiting caffeine after 2 pm and keeping your room cool (16–19 °C) can push sleep quality into the 'good' range.");

  if (concentration <= 2)
    recommendations.push("Difficulty concentrating can signal mental fatigue. Study in 25-minute focused blocks — put your phone in another room during each block.");

  if (social <= 2)
    recommendations.push("Feeling isolated is very common. Joining one campus club or study group can meaningfully improve your sense of belonging within weeks.");

  if (energy <= 2)
    recommendations.push("Low energy often improves with 20–30 minutes of light movement daily. A short walk between classes counts and doesn't require a gym.");

  if (mood >= 4 && anxiety <= 2 && sleep >= 4)
    recommendations.push("You appear to be in a good place right now — keep up whatever you're doing and check in again next week to track your progress.");

  if (recommendations.length === 0)
    recommendations.push("Your responses look balanced. Keep maintaining your current routines and check in again in a few days.");

  return {
    summary: { severity, moodScore: mood, anxietyScore: anxiety },
    recommendations,
  };
}
