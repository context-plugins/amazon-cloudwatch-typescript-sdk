import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDeliverySourcesRequest = {
  nextToken?: string;
  /** Optionally specify the maximum number of delivery sources to return in the response. */
  limit?: number;
  /**
   * An array of Amazon Resource Names (ARNs) that filters the results to delivery sources
   * associated with any specified ARN.
   */
  resourceArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDeliverySourcesRequestSchema: Schema<DescribeDeliverySourcesRequest> =
  s.object<DescribeDeliverySourcesRequest>(
    {
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      resourceArns: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
