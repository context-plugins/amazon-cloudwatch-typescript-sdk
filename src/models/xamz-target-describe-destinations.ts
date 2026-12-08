import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDestinations = {
  Logs20140328DescribeDestinations: "Logs_20140328.DescribeDestinations",
} as const;
export type XAmzTargetDescribeDestinations =
  | (typeof XAmzTargetDescribeDestinations)[keyof typeof XAmzTargetDescribeDestinations]
  | (string & {});

export const xAmzTargetDescribeDestinationsSchema: EnumSchema<XAmzTargetDescribeDestinations> =
  s.enumOf<XAmzTargetDescribeDestinations>(XAmzTargetDescribeDestinations);
