import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourcePolicySchema, type ResourcePolicy } from "./resource-policy.js";

export type DescribeResourcePoliciesResponse = {
  /** The resource policies that exist in this account. */
  resourcePolicies?: ResourcePolicy[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeResourcePoliciesResponseSchema: Schema<DescribeResourcePoliciesResponse> =
  s.object<DescribeResourcePoliciesResponse>(
    {
      resourcePolicies: s.optional(s.array(s.lazy(() => resourcePolicySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
