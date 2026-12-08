import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLogPatternSetsResponse = {
  /** The name of the resource group. */
  resourceGroupName?: string;
  /** The Amazon Web Services account ID for the resource group owner. */
  accountId?: string;
  /** The list of log pattern sets. */
  logPatternSets?: string[];
  /**
   * The token used to retrieve the next page of results. This value is null when there are no more
   * results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLogPatternSetsResponseSchema: Schema<ListLogPatternSetsResponse> =
  s.object<ListLogPatternSetsResponse>(
    {
      resourceGroupName: s.optional(s.string()),
      accountId: s.optional(s.string()),
      logPatternSets: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resourceGroupName: "ResourceGroupName",
        accountId: "AccountId",
        logPatternSets: "LogPatternSets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
