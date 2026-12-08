import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricStreamFilter = {
  /**
   * The name of the metric namespace for this filter. The namespace can contain only ASCII
   * printable characters (ASCII range 32 through 126). It must contain at least one non-whitespace
   * character.
   */
  namespace?: string;
  /**
   * The names of the metrics to either include or exclude from the metric stream. If you omit this
   * parameter, all metrics in the namespace are included or excluded, depending on whether this
   * filter is specified as an exclude filter or an include filter. Each metric name can contain
   * only ASCII printable characters (ASCII range 32 through 126). Each metric name must contain at
   * least one non-whitespace character.
   */
  metricNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricStreamFilterSchema: Schema<MetricStreamFilter> = s.object<MetricStreamFilter>(
  {
    namespace: s.optional(s.string()),
    metricNames: s.optional(s.array(s.string())),
    _keysMap: {
      namespace: "Namespace",
      metricNames: "MetricNames",
    },
  },
  { additionalProperties: s.json() },
);
