import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAlarmContributors = {
  GraniteServiceVersion20100801DescribeAlarmContributors:
    "GraniteServiceVersion20100801.DescribeAlarmContributors",
} as const;
export type XAmzTargetDescribeAlarmContributors =
  | (typeof XAmzTargetDescribeAlarmContributors)[keyof typeof XAmzTargetDescribeAlarmContributors]
  | (string & {});

export const xAmzTargetDescribeAlarmContributorsSchema: EnumSchema<XAmzTargetDescribeAlarmContributors> =
  s.enumOf<XAmzTargetDescribeAlarmContributors>(XAmzTargetDescribeAlarmContributors);
