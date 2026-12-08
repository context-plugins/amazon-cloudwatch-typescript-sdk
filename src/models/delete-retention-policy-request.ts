import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRetentionPolicyRequest = {
  /** The name of the log group. */
  logGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRetentionPolicyRequestSchema: Schema<DeleteRetentionPolicyRequest> =
  s.object<DeleteRetentionPolicyRequest>(
    {
      logGroupName: s.string(),
    },
    { additionalProperties: s.json() },
  );
