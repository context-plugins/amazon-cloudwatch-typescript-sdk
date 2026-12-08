import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relatedObservationsSchema, type RelatedObservations } from "./related-observations.js";

export type DescribeProblemObservationsResponse = {
  relatedObservations?: RelatedObservations;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeProblemObservationsResponseSchema: Schema<DescribeProblemObservationsResponse> =
  s.object<DescribeProblemObservationsResponse>(
    {
      relatedObservations: s.optional(s.lazy(() => relatedObservationsSchema)),
      _keysMap: {
        relatedObservations: "RelatedObservations",
      },
    },
    { additionalProperties: s.json() },
  );
