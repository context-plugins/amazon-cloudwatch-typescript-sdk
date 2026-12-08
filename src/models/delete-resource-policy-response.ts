import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteResourcePolicyResponse = {
  /** The revision ID of the policy that was removed, if it had one. */
  policyRevisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteResourcePolicyResponseSchema: Schema<DeleteResourcePolicyResponse> =
  s.object<DeleteResourcePolicyResponse>(
    {
      policyRevisionId: s.optional(s.string()),
      _keysMap: {
        policyRevisionId: "PolicyRevisionId",
      },
    },
    { additionalProperties: s.json() },
  );
