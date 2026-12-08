import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourcePolicyResponse = {
  /** The JSON policy document that you requested. */
  policyDocument?: string;
  /** The revision ID information for this version of the policy document that you requested. */
  policyRevisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourcePolicyResponseSchema: Schema<GetResourcePolicyResponse> =
  s.object<GetResourcePolicyResponse>(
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
