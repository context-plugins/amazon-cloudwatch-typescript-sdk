import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAnomalyDetectors = {
  GraniteServiceVersion20100801DescribeAnomalyDetectors:
    "GraniteServiceVersion20100801.DescribeAnomalyDetectors",
} as const;
export type XAmzTargetDescribeAnomalyDetectors =
  | (typeof XAmzTargetDescribeAnomalyDetectors)[keyof typeof XAmzTargetDescribeAnomalyDetectors]
  | (string & {});

export const xAmzTargetDescribeAnomalyDetectorsSchema: EnumSchema<XAmzTargetDescribeAnomalyDetectors> =
  s.enumOf<XAmzTargetDescribeAnomalyDetectors>(XAmzTargetDescribeAnomalyDetectors);
