import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeLogPatternRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** The name of the log pattern set. */
  patternSetName: string;
  /** The name of the log pattern. */
  patternName: string;
  /** The Amazon Web Services account ID for the resource group owner. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLogPatternRequestSchema: Schema<DescribeLogPatternRequest> =
  s.object<DescribeLogPatternRequest>(
    {
      resourceGroupName: s.string(),
      patternSetName: s.string(),
      patternName: s.string(),
      accountId: s.optional(s.string()),
      _keysMap: {
        resourceGroupName: "ResourceGroupName",
        patternSetName: "PatternSetName",
        patternName: "PatternName",
        accountId: "AccountId",
      },
    },
    { additionalProperties: s.json() },
  );
