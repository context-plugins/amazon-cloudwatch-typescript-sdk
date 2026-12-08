import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InsightRuleMetricDatapoint = {
  /** The timestamp of the data point. */
  timestamp: Date;
  /**
   * The number of unique contributors who published data during this timestamp. This statistic is
   * returned only if you included it in the Metrics array in your request.
   */
  uniqueContributors?: number;
  /**
   * The maximum value provided by one contributor during this timestamp. Each timestamp is
   * evaluated separately, so the identity of the max contributor could be different for each
   * timestamp. This statistic is returned only if you included it in the Metrics array in your
   * request.
   */
  maxContributorValue?: number;
  /**
   * The number of occurrences that matched the rule during this data point. This statistic is
   * returned only if you included it in the Metrics array in your request.
   */
  sampleCount?: number;
  /**
   * The average value from all contributors during the time period represented by that data point.
   * This statistic is returned only if you included it in the Metrics array in your request.
   */
  average?: number;
  /**
   * The sum of the values from all contributors during the time period represented by that data
   * point. This statistic is returned only if you included it in the Metrics array in your request.
   */
  sum?: number;
  /**
   * The minimum value from a single contributor during the time period represented by that data
   * point. This statistic is returned only if you included it in the Metrics array in your request.
   */
  minimum?: number;
  /**
   * The maximum value from a single occurence from a single contributor during the time period
   * represented by that data point. This statistic is returned only if you included it in the
   * Metrics array in your request.
   */
  maximum?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightRuleMetricDatapointSchema: Schema<InsightRuleMetricDatapoint> =
  s.object<InsightRuleMetricDatapoint>(
    {
      timestamp: s.dateTime(),
      uniqueContributors: s.optional(s.float64()),
      maxContributorValue: s.optional(s.float64()),
      sampleCount: s.optional(s.float64()),
      average: s.optional(s.float64()),
      sum: s.optional(s.float64()),
      minimum: s.optional(s.float64()),
      maximum: s.optional(s.float64()),
      _keysMap: {
        timestamp: "Timestamp",
        uniqueContributors: "UniqueContributors",
        maxContributorValue: "MaxContributorValue",
        sampleCount: "SampleCount",
        average: "Average",
        sum: "Sum",
        minimum: "Minimum",
        maximum: "Maximum",
      },
    },
    { additionalProperties: s.json() },
  );
