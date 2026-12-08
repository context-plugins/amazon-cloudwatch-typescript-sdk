import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the alarm mute rule. Valid values are SCHEDULED, ACTIVE, or EXPIRED. */
export const Status = {
  Scheduled: "SCHEDULED",
  Active: "ACTIVE",
  Expired: "EXPIRED",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
