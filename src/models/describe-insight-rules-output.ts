import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { insightRuleSchema, type InsightRule } from "./insight-rule.js";

export type DescribeInsightRulesOutput = {
  /**
   * If this parameter is present, it is a token that marks the start of the next batch of returned
   * results.
   */
  nextToken?: string;
  /** The rules returned by the operation. */
  insightRules?: InsightRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInsightRulesOutputSchema: Schema<DescribeInsightRulesOutput> =
  s.object<DescribeInsightRulesOutput>(
    {
      nextToken: s.optional(s.string()),
      insightRules: s.optional(s.array(s.lazy(() => insightRuleSchema))),
      _keysMap: {
        nextToken: "NextToken",
        insightRules: "InsightRules",
      },
    },
    { additionalProperties: s.json() },
  );
