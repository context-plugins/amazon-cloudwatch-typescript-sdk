import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeComponentConfigurationRecommendation = {
  Ec2WindowsBarleyServiceDescribeComponentConfigurationRecommendation:
    "EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation",
} as const;
export type XAmzTargetDescribeComponentConfigurationRecommendation =
  | (typeof XAmzTargetDescribeComponentConfigurationRecommendation)[keyof typeof XAmzTargetDescribeComponentConfigurationRecommendation]
  | (string & {});

export const xAmzTargetDescribeComponentConfigurationRecommendationSchema: EnumSchema<XAmzTargetDescribeComponentConfigurationRecommendation> =
  s.enumOf<XAmzTargetDescribeComponentConfigurationRecommendation>(
    XAmzTargetDescribeComponentConfigurationRecommendation,
  );
