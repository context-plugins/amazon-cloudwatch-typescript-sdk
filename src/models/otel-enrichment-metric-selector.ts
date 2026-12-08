import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OTelEnrichmentMetricSelector = {
  /**
   * The namespace of the metrics to select. Namespaces are matched exactly and are case-sensitive.
   */
  namespace: string;
  /**
   * The names of the metrics to select within the namespace. Metric names are matched exactly and
   * are case-sensitive. If this parameter is omitted, every metric in the namespace is selected. A
   * maximum of 100 metric names is allowed for each selector.
   */
  metricNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oTelEnrichmentMetricSelectorSchema: Schema<OTelEnrichmentMetricSelector> =
  s.object<OTelEnrichmentMetricSelector>(
    {
      namespace: s.string(),
      metricNames: s.optional(s.array(s.string())),
      _keysMap: {
        namespace: "Namespace",
        metricNames: "MetricNames",
      },
    },
    { additionalProperties: s.json() },
  );
