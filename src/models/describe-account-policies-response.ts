import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountPolicySchema, type AccountPolicy } from "./account-policy.js";

export type DescribeAccountPoliciesResponse = {
  /**
   * An array of structures that contain information about the CloudWatch Logs account policies that
   * match the specified filters.
   */
  accountPolicies?: AccountPolicy[];
  /** The token to use when requesting the next set of items. The token expires after 24 hours. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountPoliciesResponseSchema: Schema<DescribeAccountPoliciesResponse> =
  s.object<DescribeAccountPoliciesResponse>(
    {
      accountPolicies: s.optional(s.array(s.lazy(() => accountPolicySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
