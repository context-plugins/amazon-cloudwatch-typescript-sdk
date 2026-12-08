import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchExportTaskApi = {
  Logs20140328CancelExportTask: "Logs_20140328.CancelExportTask",
} as const;
export type XAmzTargetAmazonCloudWatchExportTaskApi =
  | (typeof XAmzTargetAmazonCloudWatchExportTaskApi)[keyof typeof XAmzTargetAmazonCloudWatchExportTaskApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchExportTaskApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchExportTaskApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchExportTaskApi>(XAmzTargetAmazonCloudWatchExportTaskApi);
