import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDestinationsRequest = {
  /** The prefix to match. If you don't specify a value, no prefix filter is applied. */
  destinationNamePrefix?: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The maximum number of items returned. If you don't specify a value, the default maximum value
   * of 50 items is used.
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDestinationsRequestSchema: Schema<DescribeDestinationsRequest> =
  s.object<DescribeDestinationsRequest>(
    {
      destinationNamePrefix: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        destinationNamePrefix: "DestinationNamePrefix",
      },
    },
    { additionalProperties: s.json() },
  );
