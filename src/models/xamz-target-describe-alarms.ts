import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAlarms = {
  GraniteServiceVersion20100801DescribeAlarms: "GraniteServiceVersion20100801.DescribeAlarms",
} as const;
export type XAmzTargetDescribeAlarms =
  | (typeof XAmzTargetDescribeAlarms)[keyof typeof XAmzTargetDescribeAlarms]
  | (string & {});

export const xAmzTargetDescribeAlarmsSchema: EnumSchema<XAmzTargetDescribeAlarms> =
  s.enumOf<XAmzTargetDescribeAlarms>(XAmzTargetDescribeAlarms);
