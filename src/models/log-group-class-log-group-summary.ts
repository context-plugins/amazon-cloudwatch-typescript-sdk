import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The log group class for this log group. For details about the features supported by each log
 * group class, see Log classes
 */
export const LogGroupClassLogGroupSummary = {
  Standard: "STANDARD",
  InfrequentAccess: "INFREQUENT_ACCESS",
  Delivery: "DELIVERY",
  Essentials: "ESSENTIALS",
} as const;
export type LogGroupClassLogGroupSummary =
  | (typeof LogGroupClassLogGroupSummary)[keyof typeof LogGroupClassLogGroupSummary]
  | (string & {});

export const logGroupClassLogGroupSummarySchema: EnumSchema<LogGroupClassLogGroupSummary> =
  s.enumOf<LogGroupClassLogGroupSummary>(LogGroupClassLogGroupSummary);
