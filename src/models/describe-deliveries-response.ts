import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliverySchema, type Delivery } from "./delivery.js";

export type DescribeDeliveriesResponse = {
  /**
   * An array of structures. Each structure contains information about one delivery in the account.
   */
  deliveries?: Delivery[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDeliveriesResponseSchema: Schema<DescribeDeliveriesResponse> =
  s.object<DescribeDeliveriesResponse>(
    {
      deliveries: s.optional(s.array(s.lazy(() => deliverySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
