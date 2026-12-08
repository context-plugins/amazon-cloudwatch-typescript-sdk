import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListManagedInsightRulesInput = {
  /** The ARN of an Amazon Web Services resource that has managed Contributor Insights rules. */
  resourceArn: string;
  /**
   * Include this value to get the next set of rules if the value was returned by the previous
   * operation.
   */
  nextToken?: string;
  /**
   * The maximum number of results to return in one operation. If you omit this parameter, the
   * default number is used. The default number is 100.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listManagedInsightRulesInputSchema: Schema<ListManagedInsightRulesInput> =
  s.object<ListManagedInsightRulesInput>(
    {
      resourceArn: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        resourceArn: "ResourceARN",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
