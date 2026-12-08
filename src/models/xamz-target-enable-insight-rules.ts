import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableInsightRules = {
  GraniteServiceVersion20100801EnableInsightRules: "GraniteServiceVersion20100801.EnableInsightRules",
} as const;
export type XAmzTargetEnableInsightRules =
  | (typeof XAmzTargetEnableInsightRules)[keyof typeof XAmzTargetEnableInsightRules]
  | (string & {});

export const xAmzTargetEnableInsightRulesSchema: EnumSchema<XAmzTargetEnableInsightRules> =
  s.enumOf<XAmzTargetEnableInsightRules>(XAmzTargetEnableInsightRules);
