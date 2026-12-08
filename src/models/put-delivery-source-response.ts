import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliverySourceSchema, type DeliverySource } from "./delivery-source.js";

export type PutDeliverySourceResponse = {
  deliverySource?: DeliverySource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDeliverySourceResponseSchema: Schema<PutDeliverySourceResponse> =
  s.object<PutDeliverySourceResponse>(
    {
      deliverySource: s.optional(s.lazy(() => deliverySourceSchema)),
    },
    { additionalProperties: s.json() },
  );
