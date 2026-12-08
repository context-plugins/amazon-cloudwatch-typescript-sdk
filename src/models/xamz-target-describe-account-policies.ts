import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAccountPolicies = {
  Logs20140328DescribeAccountPolicies: "Logs_20140328.DescribeAccountPolicies",
} as const;
export type XAmzTargetDescribeAccountPolicies =
  | (typeof XAmzTargetDescribeAccountPolicies)[keyof typeof XAmzTargetDescribeAccountPolicies]
  | (string & {});

export const xAmzTargetDescribeAccountPoliciesSchema: EnumSchema<XAmzTargetDescribeAccountPolicies> =
  s.enumOf<XAmzTargetDescribeAccountPolicies>(XAmzTargetDescribeAccountPolicies);
