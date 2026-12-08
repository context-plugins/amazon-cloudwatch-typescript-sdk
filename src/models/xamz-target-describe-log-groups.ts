import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeLogGroups = {
  Logs20140328DescribeLogGroups: "Logs_20140328.DescribeLogGroups",
} as const;
export type XAmzTargetDescribeLogGroups =
  | (typeof XAmzTargetDescribeLogGroups)[keyof typeof XAmzTargetDescribeLogGroups]
  | (string & {});

export const xAmzTargetDescribeLogGroupsSchema: EnumSchema<XAmzTargetDescribeLogGroups> =
  s.enumOf<XAmzTargetDescribeLogGroups>(XAmzTargetDescribeLogGroups);
