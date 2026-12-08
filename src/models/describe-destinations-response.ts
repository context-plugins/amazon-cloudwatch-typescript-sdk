import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";

export type DescribeDestinationsResponse = {
  /** The destinations. */
  destinations?: Destination[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDestinationsResponseSchema: Schema<DescribeDestinationsResponse> =
  s.object<DescribeDestinationsResponse>(
    {
      destinations: s.optional(s.array(s.lazy(() => destinationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
