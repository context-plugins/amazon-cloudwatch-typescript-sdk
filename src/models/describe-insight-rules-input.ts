import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeInsightRulesInput = {
  /**
   * Include this value, if it was returned by the previous operation, to get the next set of rules.
   */
  nextToken?: string;
  /**
   * The maximum number of results to return in one operation. If you omit this parameter, the
   * default of 500 is used.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInsightRulesInputSchema: Schema<DescribeInsightRulesInput> =
  s.object<DescribeInsightRulesInput>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
