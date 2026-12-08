import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDefinitionSchema, type MetricDefinition } from "./metric-definition.js";

export type BatchGetRumMetricDefinitionsResponse = {
  /**
   * An array of structures that display information about the metrics that are sent by the
   * specified app monitor to the specified destination.
   */
  metricDefinitions?: MetricDefinition[];
  /** A token that you can use in a subsequent operation to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetRumMetricDefinitionsResponseSchema: Schema<BatchGetRumMetricDefinitionsResponse> =
  s.object<BatchGetRumMetricDefinitionsResponse>(
    {
      metricDefinitions: s.optional(s.array(s.lazy(() => metricDefinitionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        metricDefinitions: "MetricDefinitions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
