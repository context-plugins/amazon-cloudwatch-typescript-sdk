import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Use this parameter to limit the returned policies to only the policies that match the policy type
 * that you specify.
 */
export const PolicyTypeDescribeAccountPoliciesRequest = {
  DataProtectionPolicy: "DATA_PROTECTION_POLICY",
  SubscriptionFilterPolicy: "SUBSCRIPTION_FILTER_POLICY",
  FieldIndexPolicy: "FIELD_INDEX_POLICY",
  TransformerPolicy: "TRANSFORMER_POLICY",
  MetricExtractionPolicy: "METRIC_EXTRACTION_POLICY",
  RetentionPolicy: "RETENTION_POLICY",
} as const;
export type PolicyTypeDescribeAccountPoliciesRequest =
  | (typeof PolicyTypeDescribeAccountPoliciesRequest)[keyof typeof PolicyTypeDescribeAccountPoliciesRequest]
  | (string & {});

export const policyTypeDescribeAccountPoliciesRequestSchema: EnumSchema<PolicyTypeDescribeAccountPoliciesRequest> =
  s.enumOf<PolicyTypeDescribeAccountPoliciesRequest>(PolicyTypeDescribeAccountPoliciesRequest);
