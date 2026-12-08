import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeWorkload = {
  Ec2WindowsBarleyServiceDescribeWorkload: "EC2WindowsBarleyService.DescribeWorkload",
} as const;
export type XAmzTargetDescribeWorkload =
  | (typeof XAmzTargetDescribeWorkload)[keyof typeof XAmzTargetDescribeWorkload]
  | (string & {});

export const xAmzTargetDescribeWorkloadSchema: EnumSchema<XAmzTargetDescribeWorkload> =
  s.enumOf<XAmzTargetDescribeWorkload>(XAmzTargetDescribeWorkload);
