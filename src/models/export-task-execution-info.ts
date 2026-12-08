import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportTaskExecutionInfo = {
  /**
   * The creation time of the export task, expressed as the number of milliseconds after Jan 1, 1970
   * 00:00:00 UTC.
   */
  creationTime?: number;
  /**
   * The completion time of the export task, expressed as the number of milliseconds after Jan 1,
   * 1970 00:00:00 UTC.
   */
  completionTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportTaskExecutionInfoSchema: Schema<ExportTaskExecutionInfo> =
  s.object<ExportTaskExecutionInfo>(
    {
      creationTime: s.optional(s.int()),
      completionTime: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
