import type { AssessmentQuestion } from "../shared/api.js";

export const QUESTIONS: AssessmentQuestion[] = [
  {
    id: "mood",
    text: "How would you rate your overall mood today?",
    type: "scale",
    min: 1,
    max: 5,
    labels: ["Very low", "Low", "Neutral", "Good", "Great"],
  },
  {
    id: "anxiety",
    text: "How anxious or stressed have you felt recently?",
    type: "scale",
    min: 1,
    max: 5,
    labels: ["Not at all", "Slightly", "Moderately", "Very", "Extremely"],
  },
  {
    id: "sleep",
    text: "How well have you been sleeping?",
    type: "scale",
    min: 1,
    max: 5,
    labels: ["Very poor", "Poor", "Fair", "Good", "Excellent"],
  },
  {
    id: "concentration",
    text: "How easily can you concentrate on your studies or tasks?",
    type: "scale",
    min: 1,
    max: 5,
    labels: ["Not at all", "Rarely", "Sometimes", "Often", "Always"],
  },
  {
    id: "social",
    text: "How connected do you feel to people around you?",
    type: "scale",
    min: 1,
    max: 5,
    labels: ["Isolated", "Mostly alone", "Neutral", "Connected", "Very connected"],
  },
  {
    id: "energy",
    text: "How would you rate your energy levels today?",
    type: "scale",
    min: 1,
    max: 5,
    labels: ["Exhausted", "Low", "Moderate", "High", "Very high"],
  },
];
