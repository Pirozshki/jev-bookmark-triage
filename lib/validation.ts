import { z } from "zod";
import type { JevAnswers } from "./types";

export const BookmarkSchema = z.object({
  id: z.string(),
  text: z.string(),
  author: z.string(),
  url: z.string().url(),
});

export const CategorySchema = z.enum([
  "demoable-new-tech",
  "how-to/opinion",
  "hype/engagement-bait",
  "off-topic",
]);

export const StackFitSchema = z.enum([
  "nextjs-react",
  "supabase/postgres",
  "vercel/deploy",
  "ai-agents/automation",
  "none",
]);

export const NoulAnswerSchema = z.object({
  noul: z.number(),
});

export const CategoryAnswerSchema = z.object({
  choice: CategorySchema,
  probabilities: z.record(CategorySchema, z.number()),
  confidence: z.number(),
});

export const StackFitAnswerSchema = z.object({
  choice: StackFitSchema,
  probabilities: z.record(StackFitSchema, z.number()),
  confidence: z.number(),
});

export const ScoreAnswerSchema = z.object({
  score: z.number(),
  probabilities: z.record(z.string(), z.number()),
  confidence: z.number(),
  legend: z.record(z.string(), z.string()).optional(),
});

export const RawJevResponseSchema = z.object({
  category: CategoryAnswerSchema,
  demoability: ScoreAnswerSchema,
  has_primary_source: NoulAnswerSchema,
  stack_fit: StackFitAnswerSchema,
});

/** Neutral answers forced into needs-review (confidence 0, finite rank). */
export const VALIDATION_FAILURE_ANSWERS: JevAnswers = {
  category: {
    choice: "off-topic",
    probabilities: {
      "demoable-new-tech": 0.25,
      "how-to/opinion": 0.25,
      "hype/engagement-bait": 0.25,
      "off-topic": 0.25,
    },
    confidence: 0.0,
  },
  demoability: {
    score: 0,
    probabilities: { 0: 1, 1: 0, 2: 0, 3: 0 },
    confidence: 0.0,
  },
  has_primary_source: {
    noul: 0.5,
  },
  stack_fit: {
    choice: "none",
    probabilities: {
      "nextjs-react": 0.2,
      "supabase/postgres": 0.2,
      "vercel/deploy": 0.2,
      "ai-agents/automation": 0.2,
      "none": 0.2,
    },
    confidence: 0.0,
  },
};
