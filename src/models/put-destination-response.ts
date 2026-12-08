import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";

export type PutDestinationResponse = {
  destination?: Destination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDestinationResponseSchema: Schema<PutDestinationResponse> = s.object<PutDestinationResponse>(
  {
    destination: s.optional(s.lazy(() => destinationSchema)),
  },
  { additionalProperties: s.json() },
);
