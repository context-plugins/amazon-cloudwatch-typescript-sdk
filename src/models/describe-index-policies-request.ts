import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeIndexPoliciesRequest = {
  /**
   * An array containing the name or ARN of the log group that you want to retrieve field index
   * policies for.
   */
  logGroupIdentifiers: string[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIndexPoliciesRequestSchema: Schema<DescribeIndexPoliciesRequest> =
  s.object<DescribeIndexPoliciesRequest>(
    {
      logGroupIdentifiers: s.array(s.string()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
