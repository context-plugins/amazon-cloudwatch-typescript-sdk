import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonCloudWatchOperationsApiSchema,
  type StatusAmazonCloudWatchOperationsApi,
} from "./status-amazon-cloud-watch-operations-api.js";

export type ImportBatch = {
  /** The unique identifier of the import batch. */
  batchId: string;
  /**
   * The current status of the import batch. Valid values are IN_PROGRESS, CANCELLED, COMPLETED and
   * FAILED.
   */
  status: StatusAmazonCloudWatchOperationsApi;
  /** The error message if the batch failed to import. Only present when status is FAILED. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importBatchSchema: Schema<ImportBatch> = s.object<ImportBatch>(
  {
    batchId: s.string(),
    status: statusAmazonCloudWatchOperationsApiSchema,
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
