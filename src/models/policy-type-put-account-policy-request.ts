import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of policy that you're creating or updating. */
export const PolicyTypePutAccountPolicyRequest = {
  DataProtectionPolicy: "DATA_PROTECTION_POLICY",
  SubscriptionFilterPolicy: "SUBSCRIPTION_FILTER_POLICY",
  FieldIndexPolicy: "FIELD_INDEX_POLICY",
  TransformerPolicy: "TRANSFORMER_POLICY",
  MetricExtractionPolicy: "METRIC_EXTRACTION_POLICY",
  RetentionPolicy: "RETENTION_POLICY",
} as const;
export type PolicyTypePutAccountPolicyRequest =
  | (typeof PolicyTypePutAccountPolicyRequest)[keyof typeof PolicyTypePutAccountPolicyRequest]
  | (string & {});

export const policyTypePutAccountPolicyRequestSchema: EnumSchema<PolicyTypePutAccountPolicyRequest> =
  s.enumOf<PolicyTypePutAccountPolicyRequest>(PolicyTypePutAccountPolicyRequest);
