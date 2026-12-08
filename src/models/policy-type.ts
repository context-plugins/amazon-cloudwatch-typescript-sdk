import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of policy for this account policy. */
export const PolicyType = {
  DataProtectionPolicy: "DATA_PROTECTION_POLICY",
  SubscriptionFilterPolicy: "SUBSCRIPTION_FILTER_POLICY",
  FieldIndexPolicy: "FIELD_INDEX_POLICY",
  TransformerPolicy: "TRANSFORMER_POLICY",
  MetricExtractionPolicy: "METRIC_EXTRACTION_POLICY",
  RetentionPolicy: "RETENTION_POLICY",
} as const;
export type PolicyType = (typeof PolicyType)[keyof typeof PolicyType] | (string & {});

export const policyTypeSchema: EnumSchema<PolicyType> = s.enumOf<PolicyType>(PolicyType);
