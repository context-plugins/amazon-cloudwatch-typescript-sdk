import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTagLogGroup = {
  Logs20140328TagLogGroup: "Logs_20140328.TagLogGroup",
} as const;
export type XAmzTargetTagLogGroup =
  | (typeof XAmzTargetTagLogGroup)[keyof typeof XAmzTargetTagLogGroup]
  | (string & {});

export const xAmzTargetTagLogGroupSchema: EnumSchema<XAmzTargetTagLogGroup> =
  s.enumOf<XAmzTargetTagLogGroup>(XAmzTargetTagLogGroup);
