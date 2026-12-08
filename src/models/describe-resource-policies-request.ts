import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyScopeSchema, type PolicyScope } from "./policy-scope.js";

export type DescribeResourcePoliciesRequest = {
  nextToken?: string;
  /** The maximum number of resource policies to be displayed with one call of this API. */
  limit?: number;
  /** The ARN of the CloudWatch Logs resource for which to query the resource policy. */
  resourceArn?: string;
  /**
   * Specifies the scope of the resource policy. Valid values are ACCOUNT or RESOURCE. When not
   * specified, defaults to ACCOUNT.
   */
  policyScope?: PolicyScope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeResourcePoliciesRequestSchema: Schema<DescribeResourcePoliciesRequest> =
  s.object<DescribeResourcePoliciesRequest>(
    {
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      resourceArn: s.optional(s.string()),
      policyScope: s.optional(s.lazy(() => policyScopeSchema)),
    },
    { additionalProperties: s.json() },
  );
