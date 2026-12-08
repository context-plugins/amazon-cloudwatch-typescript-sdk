import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { importBatchSchema, type ImportBatch } from "./import-batch.js";

export type DescribeImportTaskBatchesResponse = {
  /** The ARN of the source being imported from. */
  importSourceArn?: string;
  /** The ID of the import task. */
  importId?: string;
  /** The list of import batches that match the request filters. */
  importBatches?: ImportBatch[];
  /**
   * The token to use when requesting the next set of results. Not present if there are no
   * additional results to retrieve.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeImportTaskBatchesResponseSchema: Schema<DescribeImportTaskBatchesResponse> =
  s.object<DescribeImportTaskBatchesResponse>(
    {
      importSourceArn: s.optional(s.string()),
      importId: s.optional(s.string()),
      importBatches: s.optional(s.array(s.lazy(() => importBatchSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
