import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { localHealthEventsConfigSchema, type LocalHealthEventsConfig } from "./local-health-events-config.js";

export type HealthEventsConfig = {
  /** The health event threshold percentage set for availability scores. */
  availabilityScoreThreshold?: number;
  /** The health event threshold percentage set for performance scores. */
  performanceScoreThreshold?: number;
  availabilityLocalHealthEventsConfig?: LocalHealthEventsConfig;
  performanceLocalHealthEventsConfig?: LocalHealthEventsConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const healthEventsConfigSchema: Schema<HealthEventsConfig> = s.object<HealthEventsConfig>(
  {
    availabilityScoreThreshold: s.optional(s.float64()),
    performanceScoreThreshold: s.optional(s.float64()),
    availabilityLocalHealthEventsConfig: s.optional(s.lazy(() => localHealthEventsConfigSchema)),
    performanceLocalHealthEventsConfig: s.optional(s.lazy(() => localHealthEventsConfigSchema)),
    _keysMap: {
      availabilityScoreThreshold: "AvailabilityScoreThreshold",
      performanceScoreThreshold: "PerformanceScoreThreshold",
      availabilityLocalHealthEventsConfig: "AvailabilityLocalHealthEventsConfig",
      performanceLocalHealthEventsConfig: "PerformanceLocalHealthEventsConfig",
    },
  },
  { additionalProperties: s.json() },
);
