import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLogStreamRequest = {
  /** The name of the log group. */
  logGroupName: string;
  /** The name of the log stream. */
  logStreamName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLogStreamRequestSchema: Schema<DeleteLogStreamRequest> = s.object<DeleteLogStreamRequest>(
  {
    logGroupName: s.string(),
    logStreamName: s.string(),
  },
  { additionalProperties: s.json() },
);
