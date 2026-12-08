import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchWorkloadApi = {
  Ec2WindowsBarleyServiceAddWorkload: "EC2WindowsBarleyService.AddWorkload",
} as const;
export type XAmzTargetAmazonCloudWatchWorkloadApi =
  | (typeof XAmzTargetAmazonCloudWatchWorkloadApi)[keyof typeof XAmzTargetAmazonCloudWatchWorkloadApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchWorkloadApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchWorkloadApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchWorkloadApi>(XAmzTargetAmazonCloudWatchWorkloadApi);
