import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionSchema, type Dimension } from "./dimension.js";

export type MetricReference = {
  /** The namespace of the metric. For more information, see CloudWatchNamespaces. */
  namespace: string;
  /** Used to display the appropriate statistics in the CloudWatch console. */
  metricType: string;
  /**
   * An array of one or more dimensions that further define the metric. For more information, see
   * CloudWatchDimensions.
   */
  dimensions?: Dimension[];
  /** The name of the metric. */
  metricName: string;
  /** Amazon Web Services account ID. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricReferenceSchema: Schema<MetricReference> = s.object<MetricReference>(
  {
    namespace: s.string(),
    metricType: s.string(),
    dimensions: s.optional(s.array(s.lazy(() => dimensionSchema))),
    metricName: s.string(),
    accountId: s.optional(s.string()),
    _keysMap: {
      namespace: "Namespace",
      metricType: "MetricType",
      dimensions: "Dimensions",
      metricName: "MetricName",
      accountId: "AccountId",
    },
  },
  { additionalProperties: s.json() },
);
