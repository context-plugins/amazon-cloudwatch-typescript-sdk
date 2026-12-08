import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricFilterMatchRecord = {
  /** The event number. */
  eventNumber?: number;
  /** The raw event data. */
  eventMessage?: string;
  /** The values extracted from the event data by the filter. */
  extractedValues?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricFilterMatchRecordSchema: Schema<MetricFilterMatchRecord> =
  s.object<MetricFilterMatchRecord>(
    {
      eventNumber: s.optional(s.int()),
      eventMessage: s.optional(s.string()),
      extractedValues: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
