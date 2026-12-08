import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FilteredLogEvent = {
  /** The name of the log stream to which this event belongs. */
  logStreamName?: string;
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
  /** The ID of the event. */
  eventId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filteredLogEventSchema: Schema<FilteredLogEvent> = s.object<FilteredLogEvent>(
  {
    logStreamName: s.optional(s.string()),
    timestamp: s.optional(s.int()),
    message: s.optional(s.string()),
    ingestionTime: s.optional(s.int()),
    eventId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
