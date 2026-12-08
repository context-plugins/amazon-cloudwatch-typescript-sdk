import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUntagLogGroup = {
  Logs20140328UntagLogGroup: "Logs_20140328.UntagLogGroup",
} as const;
export type XAmzTargetUntagLogGroup =
  | (typeof XAmzTargetUntagLogGroup)[keyof typeof XAmzTargetUntagLogGroup]
  | (string & {});

export const xAmzTargetUntagLogGroupSchema: EnumSchema<XAmzTargetUntagLogGroup> =
  s.enumOf<XAmzTargetUntagLogGroup>(XAmzTargetUntagLogGroup);
