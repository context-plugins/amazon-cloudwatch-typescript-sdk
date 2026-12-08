import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchImportStatusSchema, type BatchImportStatus } from "./batch-import-status.js";

export type DescribeImportTaskBatchesRequest = {
  /** The ID of the import task to get batch information for. */
  importId: string;
  /**
   * Optional filter to list import batches by their status. Accepts multiple status values:
   * IN_PROGRESS, CANCELLED, COMPLETED and FAILED.
   */
  batchImportStatus?: BatchImportStatus[];
  /** The maximum number of import batches to return in the response. Default: 10 */
  limit?: number;
  /** The pagination token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImportTaskBatchesRequestSchema: Schema<DescribeImportTaskBatchesRequest> =
  s.object<DescribeImportTaskBatchesRequest>(
    {
      importId: s.string(),
      batchImportStatus: s.optional(s.array(s.lazy(() => batchImportStatusSchema))),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
