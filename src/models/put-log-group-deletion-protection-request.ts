import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutLogGroupDeletionProtectionRequest = {
  /**
   * The name or ARN of the log group. Type: String Length Constraints: Minimum length of 1. Maximum
   * length of 512. Pattern: [\.\-_/#A-Za-z0-9]+ Required: Yes
   */
  logGroupIdentifier: string;
  /** Whether to enable deletion protection. Type: Boolean Required: Yes */
  deletionProtectionEnabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putLogGroupDeletionProtectionRequestSchema: Schema<PutLogGroupDeletionProtectionRequest> =
  s.object<PutLogGroupDeletionProtectionRequest>(
    {
      logGroupIdentifier: s.string(),
      deletionProtectionEnabled: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
