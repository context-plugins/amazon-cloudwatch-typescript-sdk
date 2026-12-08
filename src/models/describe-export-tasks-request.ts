import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCodeAmazonCloudWatchExportTaskApiSchema,
  type StatusCodeAmazonCloudWatchExportTaskApi,
} from "./status-code-amazon-cloud-watch-export-task-api.js";

export type DescribeExportTasksRequest = {
  /**
   * The ID of the export task. Specifying a task ID filters the results to one or zero export
   * tasks.
   */
  taskId?: string;
  /**
   * The status code of the export task. Specifying a status code filters the results to zero or
   * more export tasks.
   */
  statusCode?: StatusCodeAmazonCloudWatchExportTaskApi;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The maximum number of items returned. If you don't specify a value, the default is up to 50
   * items.
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeExportTasksRequestSchema: Schema<DescribeExportTasksRequest> =
  s.object<DescribeExportTasksRequest>(
    {
      taskId: s.optional(s.string()),
      statusCode: s.optional(s.lazy(() => statusCodeAmazonCloudWatchExportTaskApiSchema)),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
