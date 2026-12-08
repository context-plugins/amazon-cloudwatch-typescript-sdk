import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricSource = {
  /** Key attributes that identify the metric source. */
  metricSourceKeyAttributes: Record<string, string>;
  /** Additional attributes for the metric source. */
  metricSourceAttributes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricSourceSchema: Schema<MetricSource> = s.object<MetricSource>(
  {
    metricSourceKeyAttributes: s.record(s.string(), s.string()),
    metricSourceAttributes: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      metricSourceKeyAttributes: "MetricSourceKeyAttributes",
      metricSourceAttributes: "MetricSourceAttributes",
    },
  },
  { additionalProperties: s.json() },
);
