import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  policyTypeDescribeAccountPoliciesRequestSchema,
  type PolicyTypeDescribeAccountPoliciesRequest,
} from "./policy-type-describe-account-policies-request.js";

export type DescribeAccountPoliciesRequest = {
  /**
   * Use this parameter to limit the returned policies to only the policies that match the policy
   * type that you specify.
   */
  policyType: PolicyTypeDescribeAccountPoliciesRequest;
  /**
   * Use this parameter to limit the returned policies to only the policy with the name that you
   * specify.
   */
  policyName?: string;
  /**
   * If you are using an account that is set up as a monitoring account for CloudWatch unified
   * cross-account observability, you can use this to specify the account ID of a source account. If
   * you do, the operation returns the account policy for the specified account. Currently, you can
   * specify only one account ID in this parameter. If you omit this parameter, only the policy in
   * the current account is returned.
   */
  accountIdentifiers?: string[];
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountPoliciesRequestSchema: Schema<DescribeAccountPoliciesRequest> =
  s.object<DescribeAccountPoliciesRequest>(
    {
      policyType: policyTypeDescribeAccountPoliciesRequestSchema,
      policyName: s.optional(s.string()),
      accountIdentifiers: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
