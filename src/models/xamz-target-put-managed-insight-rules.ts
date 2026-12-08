import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutManagedInsightRules = {
  GraniteServiceVersion20100801PutManagedInsightRules: "GraniteServiceVersion20100801.PutManagedInsightRules",
} as const;
export type XAmzTargetPutManagedInsightRules =
  | (typeof XAmzTargetPutManagedInsightRules)[keyof typeof XAmzTargetPutManagedInsightRules]
  | (string & {});

export const xAmzTargetPutManagedInsightRulesSchema: EnumSchema<XAmzTargetPutManagedInsightRules> =
  s.enumOf<XAmzTargetPutManagedInsightRules>(XAmzTargetPutManagedInsightRules);
