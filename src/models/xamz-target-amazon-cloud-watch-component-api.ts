import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchComponentApi = {
  Ec2WindowsBarleyServiceCreateComponent: "EC2WindowsBarleyService.CreateComponent",
} as const;
export type XAmzTargetAmazonCloudWatchComponentApi =
  | (typeof XAmzTargetAmazonCloudWatchComponentApi)[keyof typeof XAmzTargetAmazonCloudWatchComponentApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchComponentApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchComponentApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchComponentApi>(XAmzTargetAmazonCloudWatchComponentApi);
