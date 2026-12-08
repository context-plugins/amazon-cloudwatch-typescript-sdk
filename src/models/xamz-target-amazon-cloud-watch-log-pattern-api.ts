import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchLogPatternApi = {
  Ec2WindowsBarleyServiceCreateLogPattern: "EC2WindowsBarleyService.CreateLogPattern",
} as const;
export type XAmzTargetAmazonCloudWatchLogPatternApi =
  | (typeof XAmzTargetAmazonCloudWatchLogPatternApi)[keyof typeof XAmzTargetAmazonCloudWatchLogPatternApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchLogPatternApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchLogPatternApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchLogPatternApi>(XAmzTargetAmazonCloudWatchLogPatternApi);
