import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateExportTaskResponse = {
  /** The ID of the export task. */
  taskId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createExportTaskResponseSchema: Schema<CreateExportTaskResponse> =
  s.object<CreateExportTaskResponse>(
    {
      taskId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
