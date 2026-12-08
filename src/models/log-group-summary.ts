import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logGroupClassLogGroupSummarySchema,
  type LogGroupClassLogGroupSummary,
} from "./log-group-class-log-group-summary.js";

export type LogGroupSummary = {
  /** The name of the log group. */
  logGroupName?: string;
  /** The Amazon Resource Name (ARN) of the log group. */
  logGroupArn?: string;
  /**
   * The log group class for this log group. For details about the features supported by each log
   * group class, see Log classes
   */
  logGroupClass?: LogGroupClassLogGroupSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logGroupSummarySchema: Schema<LogGroupSummary> = s.object<LogGroupSummary>(
  {
    logGroupName: s.optional(s.string()),
    logGroupArn: s.optional(s.string()),
    logGroupClass: s.optional(s.lazy(() => logGroupClassLogGroupSummarySchema)),
  },
  { additionalProperties: s.json() },
);
