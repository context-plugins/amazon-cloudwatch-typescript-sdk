import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDeliverySourceRequest = {
  /** The name of the delivery source that you want to retrieve. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDeliverySourceRequestSchema: Schema<GetDeliverySourceRequest> =
  s.object<GetDeliverySourceRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
