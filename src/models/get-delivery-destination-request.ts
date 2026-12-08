import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDeliveryDestinationRequest = {
  /** The name of the delivery destination that you want to retrieve. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeliveryDestinationRequestSchema: Schema<GetDeliveryDestinationRequest> =
  s.object<GetDeliveryDestinationRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
