import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { observationSchema, type Observation } from "./observation.js";

export type RelatedObservations = {
  /** The list of observations related to the problem. */
  observationList?: Observation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relatedObservationsSchema: Schema<RelatedObservations> = s.object<RelatedObservations>(
  {
    observationList: s.optional(s.array(s.lazy(() => observationSchema))),
    _keysMap: {
      observationList: "ObservationList",
    },
  },
  { additionalProperties: s.json() },
);
