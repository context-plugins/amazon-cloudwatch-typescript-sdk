import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The schedule type of the updated scheduled query. */
export const ScheduleTypeUpdateScheduledQueryResponse = {
  CustomerManaged: "CUSTOMER_MANAGED",
  AwsManaged: "AWS_MANAGED",
} as const;
export type ScheduleTypeUpdateScheduledQueryResponse =
  | (typeof ScheduleTypeUpdateScheduledQueryResponse)[keyof typeof ScheduleTypeUpdateScheduledQueryResponse]
  | (string & {});

export const scheduleTypeUpdateScheduledQueryResponseSchema: EnumSchema<ScheduleTypeUpdateScheduledQueryResponse> =
  s.enumOf<ScheduleTypeUpdateScheduledQueryResponse>(ScheduleTypeUpdateScheduledQueryResponse);
