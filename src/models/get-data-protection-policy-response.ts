import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDataProtectionPolicyResponse = {
  /** The log group name or ARN that you specified in your request. */
  logGroupIdentifier?: string;
  /** The data protection policy document for this log group. */
  policyDocument?: string;
  /** The date and time that this policy was most recently updated. */
  lastUpdatedTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataProtectionPolicyResponseSchema: Schema<GetDataProtectionPolicyResponse> =
  s.object<GetDataProtectionPolicyResponse>(
    {
      logGroupIdentifier: s.optional(s.string()),
      policyDocument: s.optional(s.string()),
      lastUpdatedTime: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
