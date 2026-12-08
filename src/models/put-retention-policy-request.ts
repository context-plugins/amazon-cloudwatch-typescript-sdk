import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutRetentionPolicyRequest = {
  /** The name of the log group. */
  logGroupName: string;
  retentionInDays: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRetentionPolicyRequestSchema: Schema<PutRetentionPolicyRequest> =
  s.object<PutRetentionPolicyRequest>(
    {
      logGroupName: s.string(),
      retentionInDays: s.int(),
    },
    { additionalProperties: s.json() },
  );
