import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { batchDeleteErrorSchema, type BatchDeleteError } from "./batch-delete-error.js";
import {
  batchDeleteSuccessfulDeletionSchema,
  type BatchDeleteSuccessfulDeletion,
} from "./batch-delete-successful-deletion.js";

export type BatchDeleteInstrumentationConfigurationsResponse = {
  /**
   * Number of configurations successfully deleted. When deleting by scope, this is the total count
   * of deleted items. When deleting by ARN list, this equals the length of SuccessfulDeletions.
   */
  deletedCount: number;
  /**
   * List of successfully deleted configurations. Deleting by scope populates SignalType and
   * LocationHash per item. Deleting by ARN list populates ResourceArn per item.
   */
  successfulDeletions: BatchDeleteSuccessfulDeletion[];
  /** List of configurations that failed to delete. */
  errors: BatchDeleteError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteInstrumentationConfigurationsResponseSchema: Schema<BatchDeleteInstrumentationConfigurationsResponse> =
  s.object<BatchDeleteInstrumentationConfigurationsResponse>(
    {
      deletedCount: s.int(),
      successfulDeletions: s.array(s.lazy(() => batchDeleteSuccessfulDeletionSchema)),
      errors: s.array(s.lazy(() => batchDeleteErrorSchema)),
      _keysMap: {
        deletedCount: "DeletedCount",
        successfulDeletions: "SuccessfulDeletions",
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
