import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDeliverySources = {
  Logs20140328DescribeDeliverySources: "Logs_20140328.DescribeDeliverySources",
} as const;
export type XAmzTargetDescribeDeliverySources =
  | (typeof XAmzTargetDescribeDeliverySources)[keyof typeof XAmzTargetDescribeDeliverySources]
  | (string & {});

export const xAmzTargetDescribeDeliverySourcesSchema: EnumSchema<XAmzTargetDescribeDeliverySources> =
  s.enumOf<XAmzTargetDescribeDeliverySources>(XAmzTargetDescribeDeliverySources);
