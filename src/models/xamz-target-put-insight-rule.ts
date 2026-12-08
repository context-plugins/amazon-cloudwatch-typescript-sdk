import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutInsightRule = {
  GraniteServiceVersion20100801PutInsightRule: "GraniteServiceVersion20100801.PutInsightRule",
} as const;
export type XAmzTargetPutInsightRule =
  | (typeof XAmzTargetPutInsightRule)[keyof typeof XAmzTargetPutInsightRule]
  | (string & {});

export const xAmzTargetPutInsightRuleSchema: EnumSchema<XAmzTargetPutInsightRule> =
  s.enumOf<XAmzTargetPutInsightRule>(XAmzTargetPutInsightRule);
