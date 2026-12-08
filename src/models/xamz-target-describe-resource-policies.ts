import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeResourcePolicies = {
  Logs20140328DescribeResourcePolicies: "Logs_20140328.DescribeResourcePolicies",
} as const;
export type XAmzTargetDescribeResourcePolicies =
  | (typeof XAmzTargetDescribeResourcePolicies)[keyof typeof XAmzTargetDescribeResourcePolicies]
  | (string & {});

export const xAmzTargetDescribeResourcePoliciesSchema: EnumSchema<XAmzTargetDescribeResourcePolicies> =
  s.enumOf<XAmzTargetDescribeResourcePolicies>(XAmzTargetDescribeResourcePolicies);
