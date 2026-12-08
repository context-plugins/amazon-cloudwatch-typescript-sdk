import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDeliveryRequest = {
  /**
   * The unique ID of the delivery to delete. You can find the ID of a delivery with the
   * DescribeDeliveries operation.
   */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDeliveryRequestSchema: Schema<DeleteDeliveryRequest> = s.object<DeleteDeliveryRequest>(
  {
    id: s.string(),
  },
  { additionalProperties: s.json() },
);
