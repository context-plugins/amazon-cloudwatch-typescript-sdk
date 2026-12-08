import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionSchema, type Dimension } from "./dimension.js";

export type ApplicationSignalsMetric = {
  /** The namespace of the metric. For more information, see Namespaces. */
  namespace?: string;
  /** The name of the metric to use. */
  metricName?: string;
  /**
   * An array of one or more dimensions to use to define the metric that you want to use. For more
   * information, see Dimensions.
   */
  dimensions?: Dimension[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSignalsMetricSchema: Schema<ApplicationSignalsMetric> =
  s.object<ApplicationSignalsMetric>(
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
