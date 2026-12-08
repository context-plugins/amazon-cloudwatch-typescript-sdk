import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTagsLogGroup = {
  Logs20140328ListTagsLogGroup: "Logs_20140328.ListTagsLogGroup",
} as const;
export type XAmzTargetListTagsLogGroup =
  | (typeof XAmzTargetListTagsLogGroup)[keyof typeof XAmzTargetListTagsLogGroup]
  | (string & {});

export const xAmzTargetListTagsLogGroupSchema: EnumSchema<XAmzTargetListTagsLogGroup> =
  s.enumOf<XAmzTargetListTagsLogGroup>(XAmzTargetListTagsLogGroup);
