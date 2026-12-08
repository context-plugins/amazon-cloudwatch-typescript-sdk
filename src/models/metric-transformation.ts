import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  unitAmazonCloudWatchMetricFilterApiSchema,
  type UnitAmazonCloudWatchMetricFilterApi,
} from "./unit-amazon-cloud-watch-metric-filter-api.js";

export type MetricTransformation = {
  /** The name of the CloudWatch metric. */
  metricName: string;
  /**
   * A custom namespace to contain your metric in CloudWatch. Use namespaces to group together
   * metrics that are similar. For more information, see Namespaces.
   */
  metricNamespace: string;
  /** The value to publish to the CloudWatch metric when a filter pattern matches a log event. */
  metricValue: string;
  /**
   * (Optional) The value to emit when a filter pattern does not match a log event. This value can
   * be null.
   */
  defaultValue?: number;
  /**
   * The fields to use as dimensions for the metric. One metric filter can include as many as three
   * dimensions. Metrics extracted from log events are charged as custom metrics. To prevent
   * unexpected high charges, do not specify high-cardinality fields such as IPAddress or requestID
   * as dimensions. Each different value found for a dimension is treated as a separate metric and
   * accrues charges as a separate custom metric. CloudWatch Logs disables a metric filter if it
   * generates 1000 different name/value pairs for your specified dimensions within a certain amount
   * of time. This helps to prevent accidenta
   */
  dimensions?: Record<string, string>;
  /** The unit to assign to the metric. If you omit this, the unit is set as None. */
  unit?: UnitAmazonCloudWatchMetricFilterApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricTransformationSchema: Schema<MetricTransformation> = s.object<MetricTransformation>(
  {
    metricName: s.string(),
    metricNamespace: s.string(),
    metricValue: s.string(),
    defaultValue: s.optional(s.float64()),
    dimensions: s.optional(s.record(s.string(), s.string())),
    unit: s.optional(s.lazy(() => unitAmazonCloudWatchMetricFilterApiSchema)),
  },
  { additionalProperties: s.json() },
);
