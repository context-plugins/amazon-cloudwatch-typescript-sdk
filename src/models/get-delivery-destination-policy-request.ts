import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDeliveryDestinationPolicyRequest = {
  /** The name of the delivery destination that you want to retrieve the policy of. */
  deliveryDestinationName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeliveryDestinationPolicyRequestSchema: Schema<GetDeliveryDestinationPolicyRequest> =
  s.object<GetDeliveryDestinationPolicyRequest>(
    {
      deliveryDestinationName: s.string(),
    },
    { additionalProperties: s.json() },
  );
