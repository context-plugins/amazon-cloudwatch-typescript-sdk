import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  policyScopeResourcePolicySchema,
  type PolicyScopeResourcePolicy,
} from "./policy-scope-resource-policy.js";

export type ResourcePolicy = {
  /** The name of the resource policy. */
  policyName?: string;
  /** The details of the policy. */
  policyDocument?: string;
  /**
   * Timestamp showing when this policy was last updated, expressed as the number of milliseconds
   * after Jan 1, 1970 00:00:00 UTC.
   */
  lastUpdatedTime?: number;
  /** Specifies scope of the resource policy. Valid values are ACCOUNT or RESOURCE. */
  policyScope?: PolicyScopeResourcePolicy;
  /**
   * The ARN of the CloudWatch Logs resource to which the resource policy is attached. Only
   * populated for resource-scoped policies.
   */
  resourceArn?: string;
  /** The revision ID of the resource policy. Only populated for resource-scoped policies. */
  revisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourcePolicySchema: Schema<ResourcePolicy> = s.object<ResourcePolicy>(
  {
    policyName: s.optional(s.string()),
    policyDocument: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.int()),
    policyScope: s.optional(s.lazy(() => policyScopeResourcePolicySchema)),
    resourceArn: s.optional(s.string()),
    revisionId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
