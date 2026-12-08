import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceMetricSelectionSchema, type ResourceMetricSelection } from "./resource-metric-selection.js";

export type ResourceMetricsConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services resource that this configuration
   * applies to.
   */
  resourceArn: string;
  /** The date and time that the resource metrics configuration was created. */
  createdAt: Date;
  /**
   * The date and time that the resource metrics configuration was last updated. When the
   * configuration is first created, this value is the same as CreatedAt.
   */
  updatedAt: Date;
  /**
   * The metrics that Amazon CloudWatch collects for the resource. If this field is not present,
   * Amazon CloudWatch collects all available detailed metrics for the resource.
   */
  metricSelections?: ResourceMetricSelection[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceMetricsConfigurationSchema: Schema<ResourceMetricsConfiguration> =
  s.object<ResourceMetricsConfiguration>(
    {
      resourceArn: s.string(),
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      metricSelections: s.optional(s.array(s.lazy(() => resourceMetricSelectionSchema))),
      _keysMap: {
        resourceArn: "ResourceArn",
        createdAt: "CreatedAt",
        updatedAt: "UpdatedAt",
        metricSelections: "MetricSelections",
      },
    },
    { additionalProperties: s.json() },
  );
