import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelImportTaskRequest = {
  /** The ID of the import task to cancel. */
  importId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelImportTaskRequestSchema: Schema<CancelImportTaskRequest> =
  s.object<CancelImportTaskRequest>(
    {
      importId: s.string(),
    },
    { additionalProperties: s.json() },
  );
