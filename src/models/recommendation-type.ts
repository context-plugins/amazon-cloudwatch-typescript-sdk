import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The recommended configuration type. */
export const RecommendationType = {
  InfraOnly: "INFRA_ONLY",
  WorkloadOnly: "WORKLOAD_ONLY",
  All: "ALL",
} as const;
export type RecommendationType = (typeof RecommendationType)[keyof typeof RecommendationType] | (string & {});

export const recommendationTypeSchema: EnumSchema<RecommendationType> =
  s.enumOf<RecommendationType>(RecommendationType);
