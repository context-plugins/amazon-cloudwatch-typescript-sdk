import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAlarmsForMetric = {
  GraniteServiceVersion20100801DescribeAlarmsForMetric:
    "GraniteServiceVersion20100801.DescribeAlarmsForMetric",
} as const;
export type XAmzTargetDescribeAlarmsForMetric =
  | (typeof XAmzTargetDescribeAlarmsForMetric)[keyof typeof XAmzTargetDescribeAlarmsForMetric]
  | (string & {});

export const xAmzTargetDescribeAlarmsForMetricSchema: EnumSchema<XAmzTargetDescribeAlarmsForMetric> =
  s.enumOf<XAmzTargetDescribeAlarmsForMetric>(XAmzTargetDescribeAlarmsForMetric);
