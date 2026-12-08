import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Displays whether this is a period-based SLO or a request-based SLO. */
export const EvaluationTypeServiceLevelObjectiveSummary = {
  PeriodBased: "PeriodBased",
  RequestBased: "RequestBased",
} as const;
export type EvaluationTypeServiceLevelObjectiveSummary =
  | (typeof EvaluationTypeServiceLevelObjectiveSummary)[keyof typeof EvaluationTypeServiceLevelObjectiveSummary]
  | (string & {});

export const evaluationTypeServiceLevelObjectiveSummarySchema: EnumSchema<EvaluationTypeServiceLevelObjectiveSummary> =
  s.enumOf<EvaluationTypeServiceLevelObjectiveSummary>(EvaluationTypeServiceLevelObjectiveSummary);
