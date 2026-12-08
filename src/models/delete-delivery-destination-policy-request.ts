import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDeliveryDestinationPolicyRequest = {
  /** The name of the delivery destination that you want to delete the policy for. */
  deliveryDestinationName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDeliveryDestinationPolicyRequestSchema: Schema<DeleteDeliveryDestinationPolicyRequest> =
  s.object<DeleteDeliveryDestinationPolicyRequest>(
    {
      deliveryDestinationName: s.string(),
    },
    { additionalProperties: s.json() },
  );
