import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIndexPolicyRequest = {
  /**
   * The log group to delete the index policy for. You can specify either the name or the ARN of the
   * log group.
   */
  logGroupIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIndexPolicyRequestSchema: Schema<DeleteIndexPolicyRequest> =
  s.object<DeleteIndexPolicyRequest>(
    {
      logGroupIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
