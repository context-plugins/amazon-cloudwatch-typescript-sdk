import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLogFields = {
  Logs20140328GetLogFields: "Logs_20140328.GetLogFields",
} as const;
export type XAmzTargetGetLogFields =
  | (typeof XAmzTargetGetLogFields)[keyof typeof XAmzTargetGetLogFields]
  | (string & {});

export const xAmzTargetGetLogFieldsSchema: EnumSchema<XAmzTargetGetLogFields> =
  s.enumOf<XAmzTargetGetLogFields>(XAmzTargetGetLogFields);
