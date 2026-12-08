import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TransformedLogRecord = {
  /** The event number. */
  eventNumber?: number;
  /** The original log event message before it was transformed. */
  eventMessage?: string;
  /** The log event message after being transformed. */
  transformedEventMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transformedLogRecordSchema: Schema<TransformedLogRecord> = s.object<TransformedLogRecord>(
  {
    eventNumber: s.optional(s.int()),
    eventMessage: s.optional(s.string()),
    transformedEventMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
