import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of policy to delete. */
export const PolicyTypeDeleteAccountPolicyRequest = {
  DataProtectionPolicy: "DATA_PROTECTION_POLICY",
  SubscriptionFilterPolicy: "SUBSCRIPTION_FILTER_POLICY",
  FieldIndexPolicy: "FIELD_INDEX_POLICY",
  TransformerPolicy: "TRANSFORMER_POLICY",
  MetricExtractionPolicy: "METRIC_EXTRACTION_POLICY",
  RetentionPolicy: "RETENTION_POLICY",
} as const;
export type PolicyTypeDeleteAccountPolicyRequest =
  | (typeof PolicyTypeDeleteAccountPolicyRequest)[keyof typeof PolicyTypeDeleteAccountPolicyRequest]
  | (string & {});

export const policyTypeDeleteAccountPolicyRequestSchema: EnumSchema<PolicyTypeDeleteAccountPolicyRequest> =
  s.enumOf<PolicyTypeDeleteAccountPolicyRequest>(PolicyTypeDeleteAccountPolicyRequest);
