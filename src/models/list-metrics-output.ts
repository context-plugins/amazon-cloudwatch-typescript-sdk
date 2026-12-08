import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricSchema, type Metric } from "./metric.js";

export type ListMetricsOutput = {
  /** The metrics that match your request. */
  metrics?: Metric[];
  /** The token that marks the start of the next batch of returned results. */
  nextToken?: string;
  /**
   * If you are using this operation in a monitoring account, this array contains the account IDs of
   * the source accounts where the metrics in the returned data are from. This field is a 1:1
   * mapping between each metric that is returned and the ID of the owning account.
   */
  owningAccounts?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMetricsOutputSchema: Schema<ListMetricsOutput> = s.object<ListMetricsOutput>(
  {
    metrics: s.optional(s.array(s.lazy(() => metricSchema))),
    nextToken: s.optional(s.string()),
    owningAccounts: s.optional(s.array(s.string())),
    _keysMap: {
      metrics: "Metrics",
      nextToken: "NextToken",
      owningAccounts: "OwningAccounts",
    },
  },
  { additionalProperties: s.json() },
);
