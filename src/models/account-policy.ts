import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policyTypeSchema, type PolicyType } from "./policy-type.js";
import { scopeSchema, type Scope } from "./scope.js";

export type AccountPolicy = {
  /** The name of the account policy. */
  policyName?: string;
  /**
   * The policy document for this account policy. The JSON specified in policyDocument can be up to
   * 30,720 characters.
   */
  policyDocument?: string;
  /** The date and time that this policy was most recently updated. */
  lastUpdatedTime?: number;
  /** The type of policy for this account policy. */
  policyType?: PolicyType;
  /** The scope of the account policy. */
  scope?: Scope;
  /** The log group selection criteria that is used for this policy. */
  selectionCriteria?: string;
  /** The Amazon Web Services account ID that the policy applies to. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountPolicySchema: Schema<AccountPolicy> = s.object<AccountPolicy>(
  {
    policyName: s.optional(s.string()),
    policyDocument: s.optional(s.string()),
    lastUpdatedTime: s.optional(s.int()),
    policyType: s.optional(s.lazy(() => policyTypeSchema)),
    scope: s.optional(s.lazy(() => scopeSchema)),
    selectionCriteria: s.optional(s.string()),
    accountId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
