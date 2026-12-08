import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeComponent = {
  Ec2WindowsBarleyServiceDescribeComponent: "EC2WindowsBarleyService.DescribeComponent",
} as const;
export type XAmzTargetDescribeComponent =
  | (typeof XAmzTargetDescribeComponent)[keyof typeof XAmzTargetDescribeComponent]
  | (string & {});

export const xAmzTargetDescribeComponentSchema: EnumSchema<XAmzTargetDescribeComponent> =
  s.enumOf<XAmzTargetDescribeComponent>(XAmzTargetDescribeComponent);
