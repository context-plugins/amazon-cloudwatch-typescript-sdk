import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchApplicationApi = {
  Ec2WindowsBarleyServiceCreateApplication: "EC2WindowsBarleyService.CreateApplication",
} as const;
export type XAmzTargetAmazonCloudWatchApplicationApi =
  | (typeof XAmzTargetAmazonCloudWatchApplicationApi)[keyof typeof XAmzTargetAmazonCloudWatchApplicationApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchApplicationApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchApplicationApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchApplicationApi>(XAmzTargetAmazonCloudWatchApplicationApi);
