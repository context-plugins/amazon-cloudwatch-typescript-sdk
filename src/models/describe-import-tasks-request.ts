import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  importStatusDescribeImportTasksRequestSchema,
  type ImportStatusDescribeImportTasksRequest,
} from "./import-status-describe-import-tasks-request.js";

export type DescribeImportTasksRequest = {
  /** Optional filter to describe a specific import task by its ID. */
  importId?: string;
  /**
   * Optional filter to list imports by their status. Valid values are IN_PROGRESS, CANCELLED,
   * COMPLETED and FAILED.
   */
  importStatus?: ImportStatusDescribeImportTasksRequest;
  /** Optional filter to list imports from a specific source */
  importSourceArn?: string;
  /** The maximum number of import tasks to return in the response. Default: 50 */
  limit?: number;
  /** The pagination token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImportTasksRequestSchema: Schema<DescribeImportTasksRequest> =
  s.object<DescribeImportTasksRequest>(
    {
      importId: s.optional(s.string()),
      importStatus: s.optional(s.lazy(() => importStatusDescribeImportTasksRequestSchema)),
      importSourceArn: s.optional(s.string()),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
