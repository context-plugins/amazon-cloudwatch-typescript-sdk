import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { impactedLocationSchema, type ImpactedLocation } from "./impacted-location.js";

export type GetHealthEventOutput = {
  /** The Amazon Resource Name (ARN) of the event. */
  eventArn: string;
  /** The internally-generated identifier of a health event. */
  eventId: string;
  /** The time when a health event started. */
  startedAt: string;
  /**
   * The time when a health event was resolved. If the health event is still active, the end time is
   * not set.
   */
  endedAt?: string;
  /** The time when a health event was created. */
  createdAt?: string;
  /** The time when a health event was last updated or recalculated. */
  lastUpdatedAt: string;
  /** The locations affected by a health event. */
  impactedLocations: ImpactedLocation[];
  /** The status of a health event. */
  status: string;
  /**
   * The impact on total traffic that a health event has, in increased latency or reduced
   * availability. This is the percentage of how much latency has increased or availability has
   * decreased during the event, compared to what is typical for traffic from this client location
   * to the Amazon Web Services location using this client network.
   */
  percentOfTotalTrafficImpacted?: number;
  /** The type of impairment of a specific health event. */
  impactType: string;
  /**
   * The threshold percentage for a health score that determines, along with other configuration
   * information, when Internet Monitor creates a health event when there's an internet issue that
   * affects your application end users.
   */
  healthScoreThreshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getHealthEventOutputSchema: Schema<GetHealthEventOutput> = s.object<GetHealthEventOutput>(
  {
    eventArn: s.string(),
    eventId: s.string(),
    startedAt: s.string(),
    endedAt: s.optional(s.string()),
    createdAt: s.optional(s.string()),
    lastUpdatedAt: s.string(),
    impactedLocations: s.array(s.lazy(() => impactedLocationSchema)),
    status: s.string(),
    percentOfTotalTrafficImpacted: s.optional(s.float64()),
    impactType: s.string(),
    healthScoreThreshold: s.optional(s.float64()),
    _keysMap: {
      eventArn: "EventArn",
      eventId: "EventId",
      startedAt: "StartedAt",
      endedAt: "EndedAt",
      createdAt: "CreatedAt",
      lastUpdatedAt: "LastUpdatedAt",
      impactedLocations: "ImpactedLocations",
      status: "Status",
      percentOfTotalTrafficImpacted: "PercentOfTotalTrafficImpacted",
      impactType: "ImpactType",
      healthScoreThreshold: "HealthScoreThreshold",
    },
  },
  { additionalProperties: s.json() },
);
