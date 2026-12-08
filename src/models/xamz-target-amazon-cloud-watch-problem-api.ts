import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchProblemApi = {
  Ec2WindowsBarleyServiceDescribeProblem: "EC2WindowsBarleyService.DescribeProblem",
} as const;
export type XAmzTargetAmazonCloudWatchProblemApi =
  | (typeof XAmzTargetAmazonCloudWatchProblemApi)[keyof typeof XAmzTargetAmazonCloudWatchProblemApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchProblemApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchProblemApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchProblemApi>(XAmzTargetAmazonCloudWatchProblemApi);
