import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeImportTaskBatches = {
  Logs20140328DescribeImportTaskBatches: "Logs_20140328.DescribeImportTaskBatches",
} as const;
export type XAmzTargetDescribeImportTaskBatches =
  | (typeof XAmzTargetDescribeImportTaskBatches)[keyof typeof XAmzTargetDescribeImportTaskBatches]
  | (string & {});

export const xAmzTargetDescribeImportTaskBatchesSchema: EnumSchema<XAmzTargetDescribeImportTaskBatches> =
  s.enumOf<XAmzTargetDescribeImportTaskBatches>(XAmzTargetDescribeImportTaskBatches);
