import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFieldIndexes = {
  Logs20140328DescribeFieldIndexes: "Logs_20140328.DescribeFieldIndexes",
} as const;
export type XAmzTargetDescribeFieldIndexes =
  | (typeof XAmzTargetDescribeFieldIndexes)[keyof typeof XAmzTargetDescribeFieldIndexes]
  | (string & {});

export const xAmzTargetDescribeFieldIndexesSchema: EnumSchema<XAmzTargetDescribeFieldIndexes> =
  s.enumOf<XAmzTargetDescribeFieldIndexes>(XAmzTargetDescribeFieldIndexes);
