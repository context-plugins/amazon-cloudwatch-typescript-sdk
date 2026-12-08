import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricStreamEntrySchema, type MetricStreamEntry } from "./metric-stream-entry.js";

export type ListMetricStreamsOutput = {
  /**
   * The token that marks the start of the next batch of returned results. You can use this token in
   * a subsequent operation to get the next batch of results.
   */
  nextToken?: string;
  /** The array of metric stream information. */
  entries?: MetricStreamEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMetricStreamsOutputSchema: Schema<ListMetricStreamsOutput> =
  s.object<ListMetricStreamsOutput>(
    {
      nextToken: s.optional(s.string()),
      entries: s.optional(s.array(s.lazy(() => metricStreamEntrySchema))),
      _keysMap: {
        nextToken: "NextToken",
        entries: "Entries",
      },
    },
    { additionalProperties: s.json() },
  );
