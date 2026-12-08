import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutDeliveryDestinationPolicyRequest = {
  /** The name of the delivery destination to assign this policy to. */
  deliveryDestinationName: string;
  /** The contents of the policy. */
  deliveryDestinationPolicy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDeliveryDestinationPolicyRequestSchema: Schema<PutDeliveryDestinationPolicyRequest> =
  s.object<PutDeliveryDestinationPolicyRequest>(
    {
      deliveryDestinationName: s.string(),
      deliveryDestinationPolicy: s.string(),
    },
    { additionalProperties: s.json() },
  );
