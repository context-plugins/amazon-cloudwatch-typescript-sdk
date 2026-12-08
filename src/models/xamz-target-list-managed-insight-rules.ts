import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListManagedInsightRules = {
  GraniteServiceVersion20100801ListManagedInsightRules:
    "GraniteServiceVersion20100801.ListManagedInsightRules",
} as const;
export type XAmzTargetListManagedInsightRules =
  | (typeof XAmzTargetListManagedInsightRules)[keyof typeof XAmzTargetListManagedInsightRules]
  | (string & {});

export const xAmzTargetListManagedInsightRulesSchema: EnumSchema<XAmzTargetListManagedInsightRules> =
  s.enumOf<XAmzTargetListManagedInsightRules>(XAmzTargetListManagedInsightRules);
