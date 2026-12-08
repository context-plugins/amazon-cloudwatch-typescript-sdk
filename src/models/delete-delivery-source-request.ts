import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDeliverySourceRequest = {
  /** The name of the delivery source that you want to delete. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDeliverySourceRequestSchema: Schema<DeleteDeliverySourceRequest> =
  s.object<DeleteDeliverySourceRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
