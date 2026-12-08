import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutDestination = {
  Logs20140328PutDestination: "Logs_20140328.PutDestination",
} as const;
export type XAmzTargetPutDestination =
  | (typeof XAmzTargetPutDestination)[keyof typeof XAmzTargetPutDestination]
  | (string & {});

export const xAmzTargetPutDestinationSchema: EnumSchema<XAmzTargetPutDestination> =
  s.enumOf<XAmzTargetPutDestination>(XAmzTargetPutDestination);
