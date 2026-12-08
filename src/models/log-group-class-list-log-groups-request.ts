import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this parameter to limit the results to only those log groups in the specified log group
 * class. If you omit this parameter, log groups of all classes can be returned.
 */
export const LogGroupClassListLogGroupsRequest = {
  Standard: "STANDARD",
  InfrequentAccess: "INFREQUENT_ACCESS",
  Delivery: "DELIVERY",
  Essentials: "ESSENTIALS",
} as const;
export type LogGroupClassListLogGroupsRequest =
  | (typeof LogGroupClassListLogGroupsRequest)[keyof typeof LogGroupClassListLogGroupsRequest]
  | (string & {});

export const logGroupClassListLogGroupsRequestSchema: EnumSchema<LogGroupClassListLogGroupsRequest> =
  s.enumOf<LogGroupClassListLogGroupsRequest>(LogGroupClassListLogGroupsRequest);
