import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutSinkPolicyRequest = {
  /** The ARN of the sink to attach this policy to. */
  sinkIdentifier: string;
  /**
   * The JSON policy to use. If you are updating an existing policy, the entire existing policy is
   * replaced by what you specify here. The policy must be in JSON string format with quotation
   * marks escaped and no newlines. For examples of different types of policies, see the Examples
   * section on this page.
   */
  policy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putSinkPolicyRequestSchema: Schema<PutSinkPolicyRequest> = s.object<PutSinkPolicyRequest>(
  {
    sinkIdentifier: s.string(),
    policy: s.string(),
    _keysMap: {
      sinkIdentifier: "SinkIdentifier",
      policy: "Policy",
    },
  },
  { additionalProperties: s.json() },
);
