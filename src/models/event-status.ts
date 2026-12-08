import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the configuration update event. Possible values include INFO, WARN, and ERROR. */
export const EventStatus = {
  Info: "INFO",
  Warn: "WARN",
  Error: "ERROR",
} as const;
export type EventStatus = (typeof EventStatus)[keyof typeof EventStatus] | (string & {});

export const eventStatusSchema: EnumSchema<EventStatus> = s.enumOf<EventStatus>(EventStatus);
