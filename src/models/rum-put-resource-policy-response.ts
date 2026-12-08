import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RumPutResourcePolicyResponse = {
  /** The JSON policy document that you specified. */
  policyDocument?: string;
  /** The policy revision ID information that you specified. */
  policyRevisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rumPutResourcePolicyResponseSchema: Schema<RumPutResourcePolicyResponse> =
  s.object<RumPutResourcePolicyResponse>(
    {
      policyDocument: s.optional(s.string()),
      policyRevisionId: s.optional(s.string()),
      _keysMap: {
        policyDocument: "PolicyDocument",
        policyRevisionId: "PolicyRevisionId",
      },
    },
    { additionalProperties: s.json() },
  );
