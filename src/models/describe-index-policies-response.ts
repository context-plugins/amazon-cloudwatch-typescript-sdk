import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { indexPolicySchema, type IndexPolicy } from "./index-policy.js";

export type DescribeIndexPoliciesResponse = {
  /** An array containing the field index policies. */
  indexPolicies?: IndexPolicy[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIndexPoliciesResponseSchema: Schema<DescribeIndexPoliciesResponse> =
  s.object<DescribeIndexPoliciesResponse>(
    {
      indexPolicies: s.optional(s.array(s.lazy(() => indexPolicySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
