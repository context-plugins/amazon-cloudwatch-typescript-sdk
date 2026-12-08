import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySchema, type Policy } from "./policy.js";

export type PutDeliveryDestinationPolicyResponse = {
  policy?: Policy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDeliveryDestinationPolicyResponseSchema: Schema<PutDeliveryDestinationPolicyResponse> =
  s.object<PutDeliveryDestinationPolicyResponse>(
    {
      policy: s.optional(s.lazy(() => policySchema)),
    },
    { additionalProperties: s.json() },
  );
