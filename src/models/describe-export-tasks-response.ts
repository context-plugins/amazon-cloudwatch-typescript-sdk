import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportTaskSchema, type ExportTask } from "./export-task.js";

export type DescribeExportTasksResponse = {
  /** The export tasks. */
  exportTasks?: ExportTask[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeExportTasksResponseSchema: Schema<DescribeExportTasksResponse> =
  s.object<DescribeExportTasksResponse>(
    {
      exportTasks: s.optional(s.array(s.lazy(() => exportTaskSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
