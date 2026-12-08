import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetInsightRuleReport = {
  GraniteServiceVersion20100801GetInsightRuleReport: "GraniteServiceVersion20100801.GetInsightRuleReport",
} as const;
export type XAmzTargetGetInsightRuleReport =
  | (typeof XAmzTargetGetInsightRuleReport)[keyof typeof XAmzTargetGetInsightRuleReport]
  | (string & {});

export const xAmzTargetGetInsightRuleReportSchema: EnumSchema<XAmzTargetGetInsightRuleReport> =
  s.enumOf<XAmzTargetGetInsightRuleReport>(XAmzTargetGetInsightRuleReport);
