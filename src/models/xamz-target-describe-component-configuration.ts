import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeComponentConfiguration = {
  Ec2WindowsBarleyServiceDescribeComponentConfiguration:
    "EC2WindowsBarleyService.DescribeComponentConfiguration",
} as const;
export type XAmzTargetDescribeComponentConfiguration =
  | (typeof XAmzTargetDescribeComponentConfiguration)[keyof typeof XAmzTargetDescribeComponentConfiguration]
  | (string & {});

export const xAmzTargetDescribeComponentConfigurationSchema: EnumSchema<XAmzTargetDescribeComponentConfiguration> =
  s.enumOf<XAmzTargetDescribeComponentConfiguration>(XAmzTargetDescribeComponentConfiguration);
