import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this parameter to specify the log group class for this log group. There are four classes: The
 * Standard log class supports all CloudWatch Logs features. The Infrequent Access log class
 * supports a subset of CloudWatch Logs features and incurs lower costs. The Essentials log class
 * supports a subset of CloudWatch Logs features and incurs lower costs. Use the Delivery log class
 * only for delivering Lambda logs to store in Amazon S3 or Amazon Data Firehose. Log events in log
 * groups in the Delivery class are kept in CloudWatch Logs for only one day. This log class doesn't
 * offer rich CloudWatch Log
 */
export const LogGroupClass = {
  Standard: "STANDARD",
  InfrequentAccess: "INFREQUENT_ACCESS",
  Delivery: "DELIVERY",
  Essentials: "ESSENTIALS",
} as const;
export type LogGroupClass = (typeof LogGroupClass)[keyof typeof LogGroupClass] | (string & {});

export const logGroupClassSchema: EnumSchema<LogGroupClass> = s.enumOf<LogGroupClass>(LogGroupClass);
