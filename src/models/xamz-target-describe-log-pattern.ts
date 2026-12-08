import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeLogPattern = {
  Ec2WindowsBarleyServiceDescribeLogPattern: "EC2WindowsBarleyService.DescribeLogPattern",
} as const;
export type XAmzTargetDescribeLogPattern =
  | (typeof XAmzTargetDescribeLogPattern)[keyof typeof XAmzTargetDescribeLogPattern]
  | (string & {});

export const xAmzTargetDescribeLogPatternSchema: EnumSchema<XAmzTargetDescribeLogPattern> =
  s.enumOf<XAmzTargetDescribeLogPattern>(XAmzTargetDescribeLogPattern);
