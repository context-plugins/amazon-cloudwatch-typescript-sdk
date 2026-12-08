import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { observationSchema, type Observation } from "./observation.js";

export type DescribeObservationResponse = {
  observation?: Observation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeObservationResponseSchema: Schema<DescribeObservationResponse> =
  s.object<DescribeObservationResponse>(
    {
      observation: s.optional(s.lazy(() => observationSchema)),
      _keysMap: {
        observation: "Observation",
      },
    },
    { additionalProperties: s.json() },
  );
