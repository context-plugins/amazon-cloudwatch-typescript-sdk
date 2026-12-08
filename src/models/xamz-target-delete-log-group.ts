import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLogGroup = {
  Logs20140328DeleteLogGroup: "Logs_20140328.DeleteLogGroup",
} as const;
export type XAmzTargetDeleteLogGroup =
  | (typeof XAmzTargetDeleteLogGroup)[keyof typeof XAmzTargetDeleteLogGroup]
  | (string & {});

export const xAmzTargetDeleteLogGroupSchema: EnumSchema<XAmzTargetDeleteLogGroup> =
  s.enumOf<XAmzTargetDeleteLogGroup>(XAmzTargetDeleteLogGroup);
