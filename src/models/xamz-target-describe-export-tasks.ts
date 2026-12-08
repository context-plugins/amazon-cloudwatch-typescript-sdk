import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeExportTasks = {
  Logs20140328DescribeExportTasks: "Logs_20140328.DescribeExportTasks",
} as const;
export type XAmzTargetDescribeExportTasks =
  | (typeof XAmzTargetDescribeExportTasks)[keyof typeof XAmzTargetDescribeExportTasks]
  | (string & {});

export const xAmzTargetDescribeExportTasksSchema: EnumSchema<XAmzTargetDescribeExportTasks> =
  s.enumOf<XAmzTargetDescribeExportTasks>(XAmzTargetDescribeExportTasks);
