import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filter scheduled queries by schedule type. Valid values are CUSTOMER_MANAGED and AWS_MANAGED. If
 * not specified, scheduled queries of all schedule types are returned.
 */
export const ScheduleTypeListScheduledQueriesRequest = {
  CustomerManaged: "CUSTOMER_MANAGED",
  AwsManaged: "AWS_MANAGED",
} as const;
export type ScheduleTypeListScheduledQueriesRequest =
  | (typeof ScheduleTypeListScheduledQueriesRequest)[keyof typeof ScheduleTypeListScheduledQueriesRequest]
  | (string & {});

export const scheduleTypeListScheduledQueriesRequestSchema: EnumSchema<ScheduleTypeListScheduledQueriesRequest> =
  s.enumOf<ScheduleTypeListScheduledQueriesRequest>(ScheduleTypeListScheduledQueriesRequest);
