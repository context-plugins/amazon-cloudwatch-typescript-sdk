import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLogGroups = {
  Logs20140328ListLogGroups: "Logs_20140328.ListLogGroups",
} as const;
export type XAmzTargetListLogGroups =
  | (typeof XAmzTargetListLogGroups)[keyof typeof XAmzTargetListLogGroups]
  | (string & {});

export const xAmzTargetListLogGroupsSchema: EnumSchema<XAmzTargetListLogGroups> =
  s.enumOf<XAmzTargetListLogGroups>(XAmzTargetListLogGroups);
