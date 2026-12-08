import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InsightRuleContributorDatapoint = {
  /** The timestamp of the data point. */
  timestamp: Date;
  /** The approximate value that this contributor added during this timestamp. */
  approximateValue: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightRuleContributorDatapointSchema: Schema<InsightRuleContributorDatapoint> =
  s.object<InsightRuleContributorDatapoint>(
    {
      timestamp: s.dateTime(),
      approximateValue: s.float64(),
      _keysMap: {
        timestamp: "Timestamp",
        approximateValue: "ApproximateValue",
      },
    },
    { additionalProperties: s.json() },
  );
