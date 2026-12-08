import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteScheduledQueryRequest = {
  /** The ARN or name of the scheduled query to delete. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteScheduledQueryRequestSchema: Schema<DeleteScheduledQueryRequest> =
  s.object<DeleteScheduledQueryRequest>(
    {
      identifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
