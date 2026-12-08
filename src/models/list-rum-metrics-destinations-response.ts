import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metricDestinationSummarySchema,
  type MetricDestinationSummary,
} from "./metric-destination-summary.js";

export type ListRumMetricsDestinationsResponse = {
  /**
   * The list of CloudWatch RUM extended metrics destinations associated with the app monitor that
   * you specified.
   */
  destinations?: MetricDestinationSummary[];
  /** A token that you can use in a subsequent operation to retrieve the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRumMetricsDestinationsResponseSchema: Schema<ListRumMetricsDestinationsResponse> =
  s.object<ListRumMetricsDestinationsResponse>(
    {
      destinations: s.optional(s.array(s.lazy(() => metricDestinationSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        destinations: "Destinations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
