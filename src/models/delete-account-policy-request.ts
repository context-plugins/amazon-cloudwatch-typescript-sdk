import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  policyTypeDeleteAccountPolicyRequestSchema,
  type PolicyTypeDeleteAccountPolicyRequest,
} from "./policy-type-delete-account-policy-request.js";

export type DeleteAccountPolicyRequest = {
  /** The name of the policy to delete. */
  policyName: string;
  /** The type of policy to delete. */
  policyType: PolicyTypeDeleteAccountPolicyRequest;
  /**
   * Specifies whether to preview the impact of deleting the policy without deleting it. If you
   * specify true, CloudWatch Logs does not delete the policy and returns the estimated impact in
   * dryRunResult. The default is false. Specifying dryRun is valid only when you specify
   * RETENTION_POLICY for policyType. Only one dry run can be in progress for an account at a time.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAccountPolicyRequestSchema: Schema<DeleteAccountPolicyRequest> =
  s.object<DeleteAccountPolicyRequest>(
    {
      policyName: s.string(),
      policyType: policyTypeDeleteAccountPolicyRequestSchema,
      dryRun: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
