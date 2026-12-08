import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Displays whether this budget report is for a period-based SLO or a request-based SLO. */
export const EvaluationType = {
  PeriodBased: "PeriodBased",
  RequestBased: "RequestBased",
} as const;
export type EvaluationType = (typeof EvaluationType)[keyof typeof EvaluationType] | (string & {});

export const evaluationTypeSchema: EnumSchema<EvaluationType> = s.enumOf<EvaluationType>(EvaluationType);
