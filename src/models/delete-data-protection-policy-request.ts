import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDataProtectionPolicyRequest = {
  /** The name or ARN of the log group that you want to delete the data protection policy for. */
  logGroupIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDataProtectionPolicyRequestSchema: Schema<DeleteDataProtectionPolicyRequest> =
  s.object<DeleteDataProtectionPolicyRequest>(
    {
      logGroupIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
