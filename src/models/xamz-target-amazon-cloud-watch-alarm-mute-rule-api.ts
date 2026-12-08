import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchAlarmMuteRuleApi = {
  GraniteServiceVersion20100801DeleteAlarmMuteRule: "GraniteServiceVersion20100801.DeleteAlarmMuteRule",
} as const;
export type XAmzTargetAmazonCloudWatchAlarmMuteRuleApi =
  | (typeof XAmzTargetAmazonCloudWatchAlarmMuteRuleApi)[keyof typeof XAmzTargetAmazonCloudWatchAlarmMuteRuleApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchAlarmMuteRuleApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchAlarmMuteRuleApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchAlarmMuteRuleApi>(XAmzTargetAmazonCloudWatchAlarmMuteRuleApi);
