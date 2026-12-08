import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliverySourceSchema, type DeliverySource } from "./delivery-source.js";

export type DescribeDeliverySourcesResponse = {
  /**
   * An array of structures. Each structure contains information about one delivery source in the
   * account.
   */
  deliverySources?: DeliverySource[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDeliverySourcesResponseSchema: Schema<DescribeDeliverySourcesResponse> =
  s.object<DescribeDeliverySourcesResponse>(
    {
      deliverySources: s.optional(s.array(s.lazy(() => deliverySourceSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
