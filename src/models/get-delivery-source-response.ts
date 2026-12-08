import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliverySourceSchema, type DeliverySource } from "./delivery-source.js";

export type GetDeliverySourceResponse = {
  deliverySource?: DeliverySource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeliverySourceResponseSchema: Schema<GetDeliverySourceResponse> =
  s.object<GetDeliverySourceResponse>(
    {
      deliverySource: s.optional(s.lazy(() => deliverySourceSchema)),
    },
    { additionalProperties: s.json() },
  );
