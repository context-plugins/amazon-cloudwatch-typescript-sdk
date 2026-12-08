import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AvailabilityMeasurement = {
  /**
   * Experience scores, or health scores are calculated for different geographic and network
   * provider combinations (that is, different granularities) and also summed into global scores. If
   * you view performance or availability scores without filtering for any specific geography or
   * service provider, Amazon CloudWatch Internet Monitor provides global health scores. The Amazon
   * CloudWatch Internet Monitor chapter in the CloudWatch User Guide includes detailed information
   * about how Internet Monitor calculates health scores, including performance and availability
   * scores, and when it creates and resolves h
   */
  experienceScore?: number;
  /**
   * The impact on total traffic that a health event has, in increased latency or reduced
   * availability. This is the percentage of how much latency has increased or availability has
   * decreased during the event, compared to what is typical for traffic from this client location
   * to the Amazon Web Services location using this client network. For information about how
   * Internet Monitor calculates impact, see How Internet Monitor works in the Amazon CloudWatch
   * Internet Monitor section of the Amazon CloudWatch User Guide.
   */
  percentOfTotalTrafficImpacted?: number;
  /**
   * The percentage of impact caused by a health event for client location traffic globally. For
   * information about how Internet Monitor calculates impact, see Inside Internet Monitor in the
   * Amazon CloudWatch Internet Monitor section of the Amazon CloudWatch User Guide.
   */
  percentOfClientLocationImpacted?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availabilityMeasurementSchema: Schema<AvailabilityMeasurement> =
  s.object<AvailabilityMeasurement>(
    {
      experienceScore: s.optional(s.float64()),
      percentOfTotalTrafficImpacted: s.optional(s.float64()),
      percentOfClientLocationImpacted: s.optional(s.float64()),
      _keysMap: {
        experienceScore: "ExperienceScore",
        percentOfTotalTrafficImpacted: "PercentOfTotalTrafficImpacted",
        percentOfClientLocationImpacted: "PercentOfClientLocationImpacted",
      },
    },
    { additionalProperties: s.json() },
  );
