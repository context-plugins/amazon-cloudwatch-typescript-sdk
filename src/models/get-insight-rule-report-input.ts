import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInsightRuleReportInput = {
  /** The name of the rule that you want to see data from. */
  ruleName: string;
  /**
   * The start time of the data to use in the report. When used in a raw HTTP Query API, it is
   * formatted as yyyy-MM-dd'T'HH:mm:ss. For example, 2019-07-01T23:59:59.
   */
  startTime: Date;
  /**
   * The end time of the data to use in the report. When used in a raw HTTP Query API, it is
   * formatted as yyyy-MM-dd'T'HH:mm:ss. For example, 2019-07-01T23:59:59.
   */
  endTime: Date;
  /**
   * The period, in seconds, to use for the statistics in the InsightRuleMetricDatapoint results.
   */
  period: number;
  /**
   * The maximum number of contributors to include in the report. The range is 1 to 100. If you omit
   * this, the default of 10 is used.
   */
  maxContributorCount?: number;
  /**
   * Specifies which metrics to use for aggregation of contributor values for the report. You can
   * specify one or more of the following metrics: UniqueContributors -- the number of unique
   * contributors for each data point. MaxContributorValue -- the value of the top contributor for
   * each data point. The identity of the contributor might change for each data point in the graph.
   * If this rule aggregates by COUNT, the top contributor for each data point is the contributor
   * with the most occurrences in that period. If the rule aggregates by SUM, the top contributor is
   * the contributor with the highest sum in
   */
  metrics?: string[];
  /**
   * Determines what statistic to use to rank the contributors. Valid values are Sum and Maximum.
   */
  orderBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInsightRuleReportInputSchema: Schema<GetInsightRuleReportInput> =
  s.object<GetInsightRuleReportInput>(
    {
      ruleName: s.string(),
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      period: s.int(),
      maxContributorCount: s.optional(s.int()),
      metrics: s.optional(s.array(s.string())),
      orderBy: s.optional(s.string()),
      _keysMap: {
        ruleName: "RuleName",
        startTime: "StartTime",
        endTime: "EndTime",
        period: "Period",
        maxContributorCount: "MaxContributorCount",
        metrics: "Metrics",
        orderBy: "OrderBy",
      },
    },
    { additionalProperties: s.json() },
  );
