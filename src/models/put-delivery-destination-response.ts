import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliveryDestinationSchema, type DeliveryDestination } from "./delivery-destination.js";

export type PutDeliveryDestinationResponse = {
  deliveryDestination?: DeliveryDestination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDeliveryDestinationResponseSchema: Schema<PutDeliveryDestinationResponse> =
  s.object<PutDeliveryDestinationResponse>(
    {
      deliveryDestination: s.optional(s.lazy(() => deliveryDestinationSchema)),
    },
    { additionalProperties: s.json() },
  );
