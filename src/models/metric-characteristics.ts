import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricCharacteristics = {
  /**
   * Set this parameter to true if values for this metric consistently include spikes that should
   * not be considered to be anomalies. With this set to true, CloudWatch will expect to see spikes
   * that occurred consistently during the model training period, and won't flag future similar
   * spikes as anomalies.
   */
  periodicSpikes?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricCharacteristicsSchema: Schema<MetricCharacteristics> = s.object<MetricCharacteristics>(
  {
    periodicSpikes: s.optional(s.boolean()),
    _keysMap: {
      periodicSpikes: "PeriodicSpikes",
    },
  },
  { additionalProperties: s.json() },
);
