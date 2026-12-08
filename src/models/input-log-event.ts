import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputLogEvent = {
  /**
   * The time the event occurred, expressed as the number of milliseconds after Jan 1, 1970 00:00:00
   * UTC.
   */
  timestamp: number;
  /** The raw event message. Each log event can be no larger than 1 MB. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputLogEventSchema: Schema<InputLogEvent> = s.object<InputLogEvent>(
  {
    timestamp: s.int(),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
