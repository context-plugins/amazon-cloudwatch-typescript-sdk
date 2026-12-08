import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDeliveries = {
  Logs20140328DescribeDeliveries: "Logs_20140328.DescribeDeliveries",
} as const;
export type XAmzTargetDescribeDeliveries =
  | (typeof XAmzTargetDescribeDeliveries)[keyof typeof XAmzTargetDescribeDeliveries]
  | (string & {});

export const xAmzTargetDescribeDeliveriesSchema: EnumSchema<XAmzTargetDescribeDeliveries> =
  s.enumOf<XAmzTargetDescribeDeliveries>(XAmzTargetDescribeDeliveries);
