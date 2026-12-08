import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The schedule type of the scheduled query. Valid values are CUSTOMER_MANAGED and AWS_MANAGED. */
export const ScheduleType = {
  CustomerManaged: "CUSTOMER_MANAGED",
  AwsManaged: "AWS_MANAGED",
} as const;
export type ScheduleType = (typeof ScheduleType)[keyof typeof ScheduleType] | (string & {});

export const scheduleTypeSchema: EnumSchema<ScheduleType> = s.enumOf<ScheduleType>(ScheduleType);
