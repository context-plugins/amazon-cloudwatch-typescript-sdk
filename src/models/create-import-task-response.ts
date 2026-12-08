import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateImportTaskResponse = {
  /** A unique identifier for the import task. */
  importId?: string;
  /**
   * The ARN of the CloudWatch Logs log group created as the destination for the imported events.
   */
  importDestinationArn?: string;
  /**
   * The timestamp when the import task was created, expressed as the number of milliseconds after
   * Jan 1, 1970 00:00:00 UTC.
   */
  creationTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createImportTaskResponseSchema: Schema<CreateImportTaskResponse> =
  s.object<CreateImportTaskResponse>(
    {
      importId: s.optional(s.string()),
      importDestinationArn: s.optional(s.string()),
      creationTime: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
