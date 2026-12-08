import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliverySchema, type Delivery } from "./delivery.js";

export type GetDeliveryResponse = {
  delivery?: Delivery;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeliveryResponseSchema: Schema<GetDeliveryResponse> = s.object<GetDeliveryResponse>(
  {
    delivery: s.optional(s.lazy(() => deliverySchema)),
  },
  { additionalProperties: s.json() },
);
