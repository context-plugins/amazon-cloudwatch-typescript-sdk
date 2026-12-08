import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliveryDestinationSchema, type DeliveryDestination } from "./delivery-destination.js";

export type DescribeDeliveryDestinationsResponse = {
  /**
   * An array of structures. Each structure contains information about one delivery destination in
   * the account.
   */
  deliveryDestinations?: DeliveryDestination[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDeliveryDestinationsResponseSchema: Schema<DescribeDeliveryDestinationsResponse> =
  s.object<DescribeDeliveryDestinationsResponse>(
    {
      deliveryDestinations: s.optional(s.array(s.lazy(() => deliveryDestinationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
