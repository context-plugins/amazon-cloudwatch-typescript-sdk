import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDeleteDeletionTargetSchema,
  type BatchDeleteDeletionTarget,
} from "./batch-delete-deletion-target.js";

export type BatchDeleteInstrumentationConfigurationsRequest = {
  /** Exactly one member is set. */
  deletionTarget: BatchDeleteDeletionTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteInstrumentationConfigurationsRequestSchema: Schema<BatchDeleteInstrumentationConfigurationsRequest> =
  s.object<BatchDeleteInstrumentationConfigurationsRequest>(
    {
      deletionTarget: batchDeleteDeletionTargetSchema,
      _keysMap: {
        deletionTarget: "DeletionTarget",
      },
    },
    { additionalProperties: s.json() },
  );
