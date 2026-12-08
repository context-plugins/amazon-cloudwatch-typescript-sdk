import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAlarmHistory = {
  GraniteServiceVersion20100801DescribeAlarmHistory: "GraniteServiceVersion20100801.DescribeAlarmHistory",
} as const;
export type XAmzTargetDescribeAlarmHistory =
  | (typeof XAmzTargetDescribeAlarmHistory)[keyof typeof XAmzTargetDescribeAlarmHistory]
  | (string & {});

export const xAmzTargetDescribeAlarmHistorySchema: EnumSchema<XAmzTargetDescribeAlarmHistory> =
  s.enumOf<XAmzTargetDescribeAlarmHistory>(XAmzTargetDescribeAlarmHistory);
