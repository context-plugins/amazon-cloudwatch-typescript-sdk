import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportTaskExecutionInfoSchema, type ExportTaskExecutionInfo } from "./export-task-execution-info.js";
import { exportTaskStatusSchema, type ExportTaskStatus } from "./export-task-status.js";

export type ExportTask = {
  /** The ID of the export task. */
  taskId?: string;
  /** The name of the export task. */
  taskName?: string;
  /** The name of the log group from which logs data was exported. */
  logGroupName?: string;
  /**
   * The start time, expressed as the number of milliseconds after Jan 1, 1970 00:00:00 UTC. Events
   * with a timestamp before this time are not exported.
   */
  from?: number;
  /**
   * The end time, expressed as the number of milliseconds after Jan 1, 1970 00:00:00 UTC. Events
   * with a timestamp later than this time are not exported.
   */
  to?: number;
  /** The name of the S3 bucket to which the log data was exported. */
  destination?: string;
  /** The prefix that was used as the start of Amazon S3 key for every object exported. */
  destinationPrefix?: string;
  status?: ExportTaskStatus;
  executionInfo?: ExportTaskExecutionInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportTaskSchema: Schema<ExportTask> = s.object<ExportTask>(
  {
    taskId: s.optional(s.string()),
    taskName: s.optional(s.string()),
    logGroupName: s.optional(s.string()),
    from: s.optional(s.int()),
    to: s.optional(s.int()),
    destination: s.optional(s.string()),
    destinationPrefix: s.optional(s.string()),
    status: s.optional(s.lazy(() => exportTaskStatusSchema)),
    executionInfo: s.optional(s.lazy(() => exportTaskExecutionInfoSchema)),
  },
  { additionalProperties: s.json() },
);
