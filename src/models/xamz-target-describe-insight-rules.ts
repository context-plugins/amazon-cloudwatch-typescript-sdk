import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeInsightRules = {
  GraniteServiceVersion20100801DescribeInsightRules: "GraniteServiceVersion20100801.DescribeInsightRules",
} as const;
export type XAmzTargetDescribeInsightRules =
  | (typeof XAmzTargetDescribeInsightRules)[keyof typeof XAmzTargetDescribeInsightRules]
  | (string & {});

export const xAmzTargetDescribeInsightRulesSchema: EnumSchema<XAmzTargetDescribeInsightRules> =
  s.enumOf<XAmzTargetDescribeInsightRules>(XAmzTargetDescribeInsightRules);
