import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LocalHealthEventsConfig = {
  /**
   * The status of whether Internet Monitor creates a health event based on a threshold percentage
   * set for a local health score. The status can be ENABLED or DISABLED.
   */
  status?: string;
  /** The health event threshold percentage set for a local health score. */
  healthScoreThreshold?: number;
  /**
   * The minimum percentage of overall traffic for an application that must be impacted by an issue
   * before Internet Monitor creates an event when a threshold is crossed for a local health score.
   * If you don't set a minimum traffic impact threshold, the default value is 0.1%.
   */
  minTrafficImpact?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localHealthEventsConfigSchema: Schema<LocalHealthEventsConfig> =
  s.object<LocalHealthEventsConfig>(
    {
      status: s.optional(s.string()),
      healthScoreThreshold: s.optional(s.float64()),
      minTrafficImpact: s.optional(s.float64()),
      _keysMap: {
        status: "Status",
        healthScoreThreshold: "HealthScoreThreshold",
        minTrafficImpact: "MinTrafficImpact",
      },
    },
    { additionalProperties: s.json() },
  );
