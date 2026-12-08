import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLogObject = {
  Logs20140328GetLogObject: "Logs_20140328.GetLogObject",
} as const;
export type XAmzTargetGetLogObject =
  | (typeof XAmzTargetGetLogObject)[keyof typeof XAmzTargetGetLogObject]
  | (string & {});

export const xAmzTargetGetLogObjectSchema: EnumSchema<XAmzTargetGetLogObject> =
  s.enumOf<XAmzTargetGetLogObject>(XAmzTargetGetLogObject);
