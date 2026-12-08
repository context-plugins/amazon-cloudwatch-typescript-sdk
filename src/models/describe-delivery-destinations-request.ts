import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDeliveryDestinationsRequest = {
  nextToken?: string;
  /** Optionally specify the maximum number of delivery destinations to return in the response. */
  limit?: number;
  /**
   * An array of delivery destination names that filters the results to delivery destinations with
   * any specified name.
   */
  names?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDeliveryDestinationsRequestSchema: Schema<DescribeDeliveryDestinationsRequest> =
  s.object<DescribeDeliveryDestinationsRequest>(
    {
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      names: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
