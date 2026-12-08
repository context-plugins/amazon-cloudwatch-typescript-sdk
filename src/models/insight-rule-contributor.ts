import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  insightRuleContributorDatapointSchema,
  type InsightRuleContributorDatapoint,
} from "./insight-rule-contributor-datapoint.js";

export type InsightRuleContributor = {
  /** One of the log entry field keywords that is used to define contributors for this rule. */
  keys: string[];
  /** An approximation of the aggregate value that comes from this contributor. */
  approximateAggregateValue: number;
  /**
   * An array of the data points where this contributor is present. Only the data points when this
   * contributor appeared are included in the array.
   */
  datapoints: InsightRuleContributorDatapoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightRuleContributorSchema: Schema<InsightRuleContributor> = s.object<InsightRuleContributor>(
  {
    keys: s.array(s.string()),
    approximateAggregateValue: s.float64(),
    datapoints: s.array(s.lazy(() => insightRuleContributorDatapointSchema)),
    _keysMap: {
      keys: "Keys",
      approximateAggregateValue: "ApproximateAggregateValue",
      datapoints: "Datapoints",
    },
  },
  { additionalProperties: s.json() },
);
