import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDataProtectionPolicyRequest = {
  /**
   * The name or ARN of the log group that contains the data protection policy that you want to see.
   */
  logGroupIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDataProtectionPolicyRequestSchema: Schema<GetDataProtectionPolicyRequest> =
  s.object<GetDataProtectionPolicyRequest>(
    {
      logGroupIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
