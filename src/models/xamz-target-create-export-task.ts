import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateExportTask = {
  Logs20140328CreateExportTask: "Logs_20140328.CreateExportTask",
} as const;
export type XAmzTargetCreateExportTask =
  | (typeof XAmzTargetCreateExportTask)[keyof typeof XAmzTargetCreateExportTask]
  | (string & {});

export const xAmzTargetCreateExportTaskSchema: EnumSchema<XAmzTargetCreateExportTask> =
  s.enumOf<XAmzTargetCreateExportTask>(XAmzTargetCreateExportTask);
