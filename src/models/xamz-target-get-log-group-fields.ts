import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLogGroupFields = {
  Logs20140328GetLogGroupFields: "Logs_20140328.GetLogGroupFields",
} as const;
export type XAmzTargetGetLogGroupFields =
  | (typeof XAmzTargetGetLogGroupFields)[keyof typeof XAmzTargetGetLogGroupFields]
  | (string & {});

export const xAmzTargetGetLogGroupFieldsSchema: EnumSchema<XAmzTargetGetLogGroupFields> =
  s.enumOf<XAmzTargetGetLogGroupFields>(XAmzTargetGetLogGroupFields);
