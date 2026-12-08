import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Feedback = {
  NotSpecified: "NOT_SPECIFIED",
  Useful: "USEFUL",
  NotUseful: "NOT_USEFUL",
} as const;
export type Feedback = (typeof Feedback)[keyof typeof Feedback] | (string & {});

export const feedbackSchema: EnumSchema<Feedback> = s.enumOf<Feedback>(Feedback);
