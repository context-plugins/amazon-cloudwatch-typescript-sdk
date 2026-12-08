import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Optional filter to list imports by their status. Valid values are IN_PROGRESS, CANCELLED,
 * COMPLETED and FAILED.
 */
export const ImportStatusDescribeImportTasksRequest = {
  InProgress: "IN_PROGRESS",
  Cancelled: "CANCELLED",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type ImportStatusDescribeImportTasksRequest =
  | (typeof ImportStatusDescribeImportTasksRequest)[keyof typeof ImportStatusDescribeImportTasksRequest]
  | (string & {});

export const importStatusDescribeImportTasksRequestSchema: EnumSchema<ImportStatusDescribeImportTasksRequest> =
  s.enumOf<ImportStatusDescribeImportTasksRequest>(ImportStatusDescribeImportTasksRequest);
