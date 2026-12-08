import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutDataProtectionPolicyRequest = {
  /** Specify either the log group name or log group ARN. */
  logGroupIdentifier: string;
  /**
   * Specify the data protection policy, in JSON. This policy must include two JSON blocks: The
   * first block must include both a DataIdentifer array and an Operation property with an Audit
   * action. The DataIdentifer array lists the types of sensitive data that you want to mask. For
   * more information about the available options, see Types of data that you can mask. The
   * Operation property with an Audit action is required to find the sensitive data terms. This
   * Audit action must contain a FindingsDestination object. You can optionally use that
   * FindingsDestination object to list one or more destinations to
   */
  policyDocument: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDataProtectionPolicyRequestSchema: Schema<PutDataProtectionPolicyRequest> =
  s.object<PutDataProtectionPolicyRequest>(
    {
      logGroupIdentifier: s.string(),
      policyDocument: s.string(),
    },
    { additionalProperties: s.json() },
  );
