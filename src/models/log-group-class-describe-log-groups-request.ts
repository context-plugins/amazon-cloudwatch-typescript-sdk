import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this parameter to limit the results to only those log groups in the specified log group
 * class. If you omit this parameter, log groups of all classes can be returned. If you specify
 * either INFREQUENT_ACCESS or ESSENTIALS, the results include log groups in both the Infrequent
 * Access and Essentials log classes. Specifies the log group class for this log group. There are
 * four classes: The Standard log class supports all CloudWatch Logs features. The Infrequent Access
 * log class supports a subset of CloudWatch Logs features and incurs lower costs. The Essentials
 * log class supports a subset of Cl
 */
export const LogGroupClassDescribeLogGroupsRequest = {
  Standard: "STANDARD",
  InfrequentAccess: "INFREQUENT_ACCESS",
  Delivery: "DELIVERY",
  Essentials: "ESSENTIALS",
} as const;
export type LogGroupClassDescribeLogGroupsRequest =
  | (typeof LogGroupClassDescribeLogGroupsRequest)[keyof typeof LogGroupClassDescribeLogGroupsRequest]
  | (string & {});

export const logGroupClassDescribeLogGroupsRequestSchema: EnumSchema<LogGroupClassDescribeLogGroupsRequest> =
  s.enumOf<LogGroupClassDescribeLogGroupsRequest>(LogGroupClassDescribeLogGroupsRequest);
