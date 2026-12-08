import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The resource type that Application Insights attempted to configure, for example,
 * CLOUDWATCH_ALARM.
 */
export const EventResourceType = {
  CloudwatchAlarm: "CLOUDWATCH_ALARM",
  CloudwatchLog: "CLOUDWATCH_LOG",
  Cloudformation: "CLOUDFORMATION",
  SsmAssociation: "SSM_ASSOCIATION",
} as const;
export type EventResourceType = (typeof EventResourceType)[keyof typeof EventResourceType] | (string & {});

export const eventResourceTypeSchema: EnumSchema<EventResourceType> =
  s.enumOf<EventResourceType>(EventResourceType);
