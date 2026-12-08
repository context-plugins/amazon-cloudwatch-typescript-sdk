import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateImportTask = {
  Logs20140328CreateImportTask: "Logs_20140328.CreateImportTask",
} as const;
export type XAmzTargetCreateImportTask =
  | (typeof XAmzTargetCreateImportTask)[keyof typeof XAmzTargetCreateImportTask]
  | (string & {});

export const xAmzTargetCreateImportTaskSchema: EnumSchema<XAmzTargetCreateImportTask> =
  s.enumOf<XAmzTargetCreateImportTask>(XAmzTargetCreateImportTask);
