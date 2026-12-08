import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDeliveriesRequest = {
  nextToken?: string;
  /** Optionally specify the maximum number of deliveries to return in the response. */
  limit?: number;
  /**
   * An array of delivery source names that filters the results to deliveries associated with any
   * specified delivery source.
   */
  deliverySourceNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDeliveriesRequestSchema: Schema<DescribeDeliveriesRequest> =
  s.object<DescribeDeliveriesRequest>(
    {
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      deliverySourceNames: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
