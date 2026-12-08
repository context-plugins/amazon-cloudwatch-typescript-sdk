import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status code of the export task. Specifying a status code filters the results to zero or more
 * export tasks.
 */
export const StatusCodeAmazonCloudWatchExportTaskApi = {
  Cancelled: "CANCELLED",
  Completed: "COMPLETED",
  Failed: "FAILED",
  Pending: "PENDING",
  PendingCancel: "PENDING_CANCEL",
  Running: "RUNNING",
} as const;
export type StatusCodeAmazonCloudWatchExportTaskApi =
  | (typeof StatusCodeAmazonCloudWatchExportTaskApi)[keyof typeof StatusCodeAmazonCloudWatchExportTaskApi]
  | (string & {});

export const statusCodeAmazonCloudWatchExportTaskApiSchema: EnumSchema<StatusCodeAmazonCloudWatchExportTaskApi> =
  s.enumOf<StatusCodeAmazonCloudWatchExportTaskApi>(StatusCodeAmazonCloudWatchExportTaskApi);
