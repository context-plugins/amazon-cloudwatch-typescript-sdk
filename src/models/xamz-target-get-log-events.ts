import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLogEvents = {
  Logs20140328GetLogEvents: "Logs_20140328.GetLogEvents",
} as const;
export type XAmzTargetGetLogEvents =
  | (typeof XAmzTargetGetLogEvents)[keyof typeof XAmzTargetGetLogEvents]
  | (string & {});

export const xAmzTargetGetLogEventsSchema: EnumSchema<XAmzTargetGetLogEvents> =
  s.enumOf<XAmzTargetGetLogEvents>(XAmzTargetGetLogEvents);
