import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLogStreamRequest = {
  /** The name of the log group. */
  logGroupName: string;
  /** The name of the log stream. */
  logStreamName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLogStreamRequestSchema: Schema<CreateLogStreamRequest> = s.object<CreateLogStreamRequest>(
  {
    logGroupName: s.string(),
    logStreamName: s.string(),
  },
  { additionalProperties: s.json() },
);
