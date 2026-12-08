import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roundTripTimeSchema, type RoundTripTime } from "./round-trip-time.js";

export type PerformanceMeasurement = {
  /**
   * Experience scores, or health scores, are calculated for different geographic and network
   * provider combinations (that is, different granularities) and also totaled into global scores.
   * If you view performance or availability scores without filtering for any specific geography or
   * service provider, Amazon CloudWatch Internet Monitor provides global health scores. The Amazon
   * CloudWatch Internet Monitor chapter in the CloudWatch User Guide includes detailed information
   * about how Internet Monitor calculates health scores, including performance and availability
   * scores, and when it creates and resolves
   */
  experienceScore?: number;
  /**
   * The impact on total traffic that a health event has, in increased latency or reduced
   * availability. This is the percentage of how much latency has increased or availability has
   * decreased during the event, compared to what is typical for traffic from this client location
   * to the Amazon Web Services location using this client network. For more information, see When
   * Amazon Web Services creates and resolves health events in the Amazon CloudWatch Internet
   * Monitor section of the CloudWatch User Guide.
   */
  percentOfTotalTrafficImpacted?: number;
  /**
   * How much performance impact was caused by a health event at a client location. For performance,
   * this is the percentage of how much latency increased during the event compared to typical
   * performance for traffic, from this client location to an Amazon Web Services location, using a
   * specific client network. For more information, see When Amazon Web Services creates and
   * resolves health events in the Amazon CloudWatch Internet Monitor section of the CloudWatch User
   * Guide.
   */
  percentOfClientLocationImpacted?: number;
  roundTripTime?: RoundTripTime;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const performanceMeasurementSchema: Schema<PerformanceMeasurement> = s.object<PerformanceMeasurement>(
  {
    experienceScore: s.optional(s.float64()),
    percentOfTotalTrafficImpacted: s.optional(s.float64()),
    percentOfClientLocationImpacted: s.optional(s.float64()),
    roundTripTime: s.optional(s.lazy(() => roundTripTimeSchema)),
    _keysMap: {
      experienceScore: "ExperienceScore",
      percentOfTotalTrafficImpacted: "PercentOfTotalTrafficImpacted",
      percentOfClientLocationImpacted: "PercentOfClientLocationImpacted",
      roundTripTime: "RoundTripTime",
    },
  },
  { additionalProperties: s.json() },
);
