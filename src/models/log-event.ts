import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LogEvent = {
  /** The time stamp of the log event. */
  timestamp?: number;
  /** The message content of the log event. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logEventSchema: Schema<LogEvent> = s.object<LogEvent>(
  {
    timestamp: s.optional(s.int()),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
