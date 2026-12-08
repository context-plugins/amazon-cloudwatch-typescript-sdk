import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeQueryDefinitions = {
  Logs20140328DescribeQueryDefinitions: "Logs_20140328.DescribeQueryDefinitions",
} as const;
export type XAmzTargetDescribeQueryDefinitions =
  | (typeof XAmzTargetDescribeQueryDefinitions)[keyof typeof XAmzTargetDescribeQueryDefinitions]
  | (string & {});

export const xAmzTargetDescribeQueryDefinitionsSchema: EnumSchema<XAmzTargetDescribeQueryDefinitions> =
  s.enumOf<XAmzTargetDescribeQueryDefinitions>(XAmzTargetDescribeQueryDefinitions);
