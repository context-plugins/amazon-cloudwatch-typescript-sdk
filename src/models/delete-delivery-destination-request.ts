import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDeliveryDestinationRequest = {
  /**
   * The name of the delivery destination that you want to delete. You can find a list of delivery
   * destination names by using the DescribeDeliveryDestinations operation.
   */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDeliveryDestinationRequestSchema: Schema<DeleteDeliveryDestinationRequest> =
  s.object<DeleteDeliveryDestinationRequest>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
