import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourcePolicySchema, type ResourcePolicy } from "./resource-policy.js";

export type PutResourcePolicyResponse = {
  resourcePolicy?: ResourcePolicy;
  /**
   * The revision ID of the created or updated resource policy. Only returned for resource-scoped
   * policies.
   */
  revisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putResourcePolicyResponseSchema: Schema<PutResourcePolicyResponse> =
  s.object<PutResourcePolicyResponse>(
    {
      resourcePolicy: s.optional(s.lazy(() => resourcePolicySchema)),
      revisionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
