import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilityMeasurementSchema, type AvailabilityMeasurement } from "./availability-measurement.js";
import { performanceMeasurementSchema, type PerformanceMeasurement } from "./performance-measurement.js";

export type InternetHealth = {
  availability?: AvailabilityMeasurement;
  performance?: PerformanceMeasurement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internetHealthSchema: Schema<InternetHealth> = s.object<InternetHealth>(
  {
    availability: s.optional(s.lazy(() => availabilityMeasurementSchema)),
    performance: s.optional(s.lazy(() => performanceMeasurementSchema)),
    _keysMap: {
      availability: "Availability",
      performance: "Performance",
    },
  },
  { additionalProperties: s.json() },
);
