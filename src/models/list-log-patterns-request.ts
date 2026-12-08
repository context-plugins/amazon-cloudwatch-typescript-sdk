import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLogPatternsRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** The name of the log pattern set. */
  patternSetName?: string;
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another call with the returned NextToken value.
   */
  maxResults?: number;
  /** The token to request the next page of results. */
  nextToken?: string;
  /** The Amazon Web Services account ID for the resource group owner. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLogPatternsRequestSchema: Schema<ListLogPatternsRequest> = s.object<ListLogPatternsRequest>(
  {
    resourceGroupName: s.string(),
    patternSetName: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    accountId: s.optional(s.string()),
    _keysMap: {
      resourceGroupName: "ResourceGroupName",
      patternSetName: "PatternSetName",
      maxResults: "MaxResults",
      nextToken: "NextToken",
      accountId: "AccountId",
    },
  },
  { additionalProperties: s.json() },
);
