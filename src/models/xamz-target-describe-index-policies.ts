import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeIndexPolicies = {
  Logs20140328DescribeIndexPolicies: "Logs_20140328.DescribeIndexPolicies",
} as const;
export type XAmzTargetDescribeIndexPolicies =
  | (typeof XAmzTargetDescribeIndexPolicies)[keyof typeof XAmzTargetDescribeIndexPolicies]
  | (string & {});

export const xAmzTargetDescribeIndexPoliciesSchema: EnumSchema<XAmzTargetDescribeIndexPolicies> =
  s.enumOf<XAmzTargetDescribeIndexPolicies>(XAmzTargetDescribeIndexPolicies);
