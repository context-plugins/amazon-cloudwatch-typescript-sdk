import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableInsightRules = {
  GraniteServiceVersion20100801DisableInsightRules: "GraniteServiceVersion20100801.DisableInsightRules",
} as const;
export type XAmzTargetDisableInsightRules =
  | (typeof XAmzTargetDisableInsightRules)[keyof typeof XAmzTargetDisableInsightRules]
  | (string & {});

export const xAmzTargetDisableInsightRulesSchema: EnumSchema<XAmzTargetDisableInsightRules> =
  s.enumOf<XAmzTargetDisableInsightRules>(XAmzTargetDisableInsightRules);
