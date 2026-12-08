import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LiveTailSessionLogEvent = {
  /** The name of the log stream that ingested this log event. */
  logStreamName?: string;
  /** The name or ARN of the log group that ingested this log event. */
  logGroupIdentifier?: string;
  /** The log event message text. */
  message?: string;
  /** The timestamp specifying when this log event was created. */
  timestamp?: number;
  /** The timestamp specifying when this log event was ingested into the log group. */
  ingestionTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liveTailSessionLogEventSchema: Schema<LiveTailSessionLogEvent> =
  s.object<LiveTailSessionLogEvent>(
    {
      logStreamName: s.optional(s.string()),
      logGroupIdentifier: s.optional(s.string()),
      message: s.optional(s.string()),
      timestamp: s.optional(s.int()),
      ingestionTime: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
