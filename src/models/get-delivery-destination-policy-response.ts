import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { policySchema, type Policy } from "./policy.js";

export type GetDeliveryDestinationPolicyResponse = {
  policy?: Policy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeliveryDestinationPolicyResponseSchema: Schema<GetDeliveryDestinationPolicyResponse> =
  s.object<GetDeliveryDestinationPolicyResponse>(
    {
      policy: s.optional(s.lazy(() => policySchema)),
    },
    { additionalProperties: s.json() },
  );
