import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceMetricSelectionSchema, type ResourceMetricSelection } from "./resource-metric-selection.js";

export type CreateResourceMetricsConfigurationInput = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services resource to enable detailed
   * monitoring for.
   */
  resourceArn: string;
  /**
   * Specifies which metrics Amazon CloudWatch collects for the resource. If you omit this
   * parameter, Amazon CloudWatch collects all available detailed metrics for the resource.
   */
  metricSelections?: ResourceMetricSelection[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createResourceMetricsConfigurationInputSchema: Schema<CreateResourceMetricsConfigurationInput> =
  s.object<CreateResourceMetricsConfigurationInput>(
    {
      resourceArn: s.string(),
      metricSelections: s.optional(s.array(s.lazy(() => resourceMetricSelectionSchema))),
      _keysMap: {
        resourceArn: "ResourceArn",
        metricSelections: "MetricSelections",
      },
    },
    { additionalProperties: s.json() },
  );
