import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightRuleContributorSchema, type InsightRuleContributor } from "./insight-rule-contributor.js";
import {
  insightRuleMetricDatapointSchema,
  type InsightRuleMetricDatapoint,
} from "./insight-rule-metric-datapoint.js";

export type GetInsightRuleReportOutput = {
  /**
   * An array of the strings used as the keys for this rule. The keys are the dimensions used to
   * classify contributors. If the rule contains more than one key, then each unique combination of
   * values for the keys is counted as a unique contributor.
   */
  keyLabels?: string[];
  /** Specifies whether this rule aggregates contributor data by COUNT or SUM. */
  aggregationStatistic?: string;
  /** The sum of the values from all individual contributors that match the rule. */
  aggregateValue?: number;
  /** An approximate count of the unique contributors found by this rule in this time period. */
  approximateUniqueCount?: number;
  /**
   * An array of the unique contributors found by this rule in this time period. If the rule
   * contains multiple keys, each combination of values for the keys counts as a unique contributor.
   */
  contributors?: InsightRuleContributor[];
  /** A time series of metric data points that matches the time period in the rule request. */
  metricDatapoints?: InsightRuleMetricDatapoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInsightRuleReportOutputSchema: Schema<GetInsightRuleReportOutput> =
  s.object<GetInsightRuleReportOutput>(
    {
      keyLabels: s.optional(s.array(s.string())),
      aggregationStatistic: s.optional(s.string()),
      aggregateValue: s.optional(s.float64()),
      approximateUniqueCount: s.optional(s.int()),
      contributors: s.optional(s.array(s.lazy(() => insightRuleContributorSchema))),
      metricDatapoints: s.optional(s.array(s.lazy(() => insightRuleMetricDatapointSchema))),
      _keysMap: {
        keyLabels: "KeyLabels",
        aggregationStatistic: "AggregationStatistic",
        aggregateValue: "AggregateValue",
        approximateUniqueCount: "ApproximateUniqueCount",
        contributors: "Contributors",
        metricDatapoints: "MetricDatapoints",
      },
    },
    { additionalProperties: s.json() },
  );
