import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonCloudWatchImportTaskApi = {
  Logs20140328CancelImportTask: "Logs_20140328.CancelImportTask",
} as const;
export type XAmzTargetAmazonCloudWatchImportTaskApi =
  | (typeof XAmzTargetAmazonCloudWatchImportTaskApi)[keyof typeof XAmzTargetAmazonCloudWatchImportTaskApi]
  | (string & {});

export const xAmzTargetAmazonCloudWatchImportTaskApiSchema: EnumSchema<XAmzTargetAmazonCloudWatchImportTaskApi> =
  s.enumOf<XAmzTargetAmazonCloudWatchImportTaskApi>(XAmzTargetAmazonCloudWatchImportTaskApi);
