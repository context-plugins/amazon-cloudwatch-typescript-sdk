import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionSchema, type Dimension } from "./dimension.js";

export type Metric = {
  /** The namespace of the metric. */
  namespace?: string;
  /** The name of the metric. This is a required field. */
  metricName?: string;
  /** The dimensions for the metric. */
  dimensions?: Dimension[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricSchema: Schema<Metric> = s.object<Metric>(
  {
    namespace: s.optional(s.string()),
    metricName: s.optional(s.string()),
    dimensions: s.optional(s.array(s.lazy(() => dimensionSchema))),
    _keysMap: {
      namespace: "Namespace",
      metricName: "MetricName",
      dimensions: "Dimensions",
    },
  },
  { additionalProperties: s.json() },
);
