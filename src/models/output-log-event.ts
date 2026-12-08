import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutputLogEvent = {
  /**
   * The time the event occurred, expressed as the number of milliseconds after Jan 1, 1970 00:00:00
   * UTC.
   */
  timestamp?: number;
  /** The data contained in the log event. */
  message?: string;
  /**
   * The time the event was ingested, expressed as the number of milliseconds after Jan 1, 1970
   * 00:00:00 UTC.
   */
  ingestionTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputLogEventSchema: Schema<OutputLogEvent> = s.object<OutputLogEvent>(
  {
    timestamp: s.optional(s.int()),
    message: s.optional(s.string()),
    ingestionTime: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
