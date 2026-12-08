import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityMetricDataSchema, type EntityMetricData } from "./entity-metric-data.js";
import { metricDatumSchema, type MetricDatum } from "./metric-datum.js";

export type PutMetricDataInput = {
  /**
   * The namespace for the metric data. You can use ASCII characters for the namespace, except for
   * control characters which are not supported. To avoid conflicts with Amazon Web Services service
   * namespaces, you should not specify a namespace that begins with AWS/
   */
  namespace: string;
  /**
   * The data for the metrics. Use this parameter if your metrics do not contain associated
   * entities. The array can include no more than 1000 metrics per call. The limit of metrics
   * allowed, 1000, is the sum of both EntityMetricData and MetricData metrics.
   */
  metricData?: MetricDatum[];
  /**
   * Data for metrics that contain associated entity information. You can include up to two
   * EntityMetricData objects, each of which can contain a single Entity and associated metrics. The
   * limit of metrics allowed, 1000, is the sum of both EntityMetricData and MetricData metrics.
   */
  entityMetricData?: EntityMetricData[];
  /**
   * Whether to accept valid metric data when an invalid entity is sent. When set to true: Any
   * validation error (for entity or metric data) will fail the entire request, and no data will be
   * ingested. The failed operation will return a 400 result with the error. When set to false:
   * Validation errors in the entity will not associate the metric with the entity, but the metric
   * data will still be accepted and ingested. Validation errors in the metric data will fail the
   * entire request, and no data will be ingested. In the case of an invalid entity, the operation
   * will return a 200 status, but an additional
   */
  strictEntityValidation?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putMetricDataInputSchema: Schema<PutMetricDataInput> = s.object<PutMetricDataInput>(
  {
    namespace: s.string(),
    metricData: s.optional(s.array(s.lazy(() => metricDatumSchema))),
    entityMetricData: s.optional(s.array(s.lazy(() => entityMetricDataSchema))),
    strictEntityValidation: s.optional(s.boolean()),
    _keysMap: {
      namespace: "Namespace",
      metricData: "MetricData",
      entityMetricData: "EntityMetricData",
      strictEntityValidation: "StrictEntityValidation",
    },
  },
  { additionalProperties: s.json() },
);
