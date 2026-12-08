import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logPatternSchema, type LogPattern } from "./log-pattern.js";

export type ListLogPatternsResponse = {
  /** The name of the resource group. */
  resourceGroupName?: string;
  /** The Amazon Web Services account ID for the resource group owner. */
  accountId?: string;
  /** The list of log patterns. */
  logPatterns?: LogPattern[];
  /**
   * The token used to retrieve the next page of results. This value is null when there are no more
   * results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLogPatternsResponseSchema: Schema<ListLogPatternsResponse> =
  s.object<ListLogPatternsResponse>(
    {
      resourceGroupName: s.optional(s.string()),
      accountId: s.optional(s.string()),
      logPatterns: s.optional(s.array(s.lazy(() => logPatternSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resourceGroupName: "ResourceGroupName",
        accountId: "AccountId",
        logPatterns: "LogPatterns",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
