import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageDataSchema, type MessageData } from "./message-data.js";
import { metricDataResultSchema, type MetricDataResult } from "./metric-data-result.js";

export type GetMetricDataOutput = {
  /** The metrics that are returned, including the metric name, namespace, and dimensions. */
  metricDataResults?: MetricDataResult[];
  /** A token that marks the next batch of returned results. */
  nextToken?: string;
  /**
   * Contains a message about this GetMetricData operation, if the operation results in such a
   * message. An example of a message that might be returned is Maximum number of allowed metrics
   * exceeded. If there is a message, as much of the operation as possible is still executed. A
   * message appears here only if it is related to the global GetMetricData operation. Any message
   * about a specific metric returned by the operation appears in the MetricDataResult object
   * returned for that metric.
   */
  messages?: MessageData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMetricDataOutputSchema: Schema<GetMetricDataOutput> = s.object<GetMetricDataOutput>(
  {
    metricDataResults: s.optional(s.array(s.lazy(() => metricDataResultSchema))),
    nextToken: s.optional(s.string()),
    messages: s.optional(s.array(s.lazy(() => messageDataSchema))),
    _keysMap: {
      metricDataResults: "MetricDataResults",
      nextToken: "NextToken",
      messages: "Messages",
    },
  },
  { additionalProperties: s.json() },
);
