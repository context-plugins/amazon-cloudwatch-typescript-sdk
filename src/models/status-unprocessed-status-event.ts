import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status that failed to be processed. */
export const StatusUnprocessedStatusEvent = {
  Ready: "READY",
  Error: "ERROR",
  Active: "ACTIVE",
  Disabled: "DISABLED",
} as const;
export type StatusUnprocessedStatusEvent =
  | (typeof StatusUnprocessedStatusEvent)[keyof typeof StatusUnprocessedStatusEvent]
  | (string & {});

export const statusUnprocessedStatusEventSchema: EnumSchema<StatusUnprocessedStatusEvent> =
  s.enumOf<StatusUnprocessedStatusEvent>(StatusUnprocessedStatusEvent);
