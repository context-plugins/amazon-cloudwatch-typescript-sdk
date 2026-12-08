import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutLogEvents = {
  Logs20140328PutLogEvents: "Logs_20140328.PutLogEvents",
} as const;
export type XAmzTargetPutLogEvents =
  | (typeof XAmzTargetPutLogEvents)[keyof typeof XAmzTargetPutLogEvents]
  | (string & {});

export const xAmzTargetPutLogEventsSchema: EnumSchema<XAmzTargetPutLogEvents> =
  s.enumOf<XAmzTargetPutLogEvents>(XAmzTargetPutLogEvents);
