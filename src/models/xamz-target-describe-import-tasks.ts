import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeImportTasks = {
  Logs20140328DescribeImportTasks: "Logs_20140328.DescribeImportTasks",
} as const;
export type XAmzTargetDescribeImportTasks =
  | (typeof XAmzTargetDescribeImportTasks)[keyof typeof XAmzTargetDescribeImportTasks]
  | (string & {});

export const xAmzTargetDescribeImportTasksSchema: EnumSchema<XAmzTargetDescribeImportTasks> =
  s.enumOf<XAmzTargetDescribeImportTasks>(XAmzTargetDescribeImportTasks);
