import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceMetricSelectionSchema, type ResourceMetricSelection } from "./resource-metric-selection.js";

export type UpdateResourceMetricsConfigurationInput = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services resource to update the resource
   * metrics configuration for.
   */
  resourceArn: string;
  /**
   * Specifies which metrics Amazon CloudWatch collects for the resource. The selections that you
   * provide completely replace any existing metric selections. If you omit this parameter, Amazon
   * CloudWatch removes any existing metric selection filter and collects all available detailed
   * metrics for the resource.
   */
  metricSelections?: ResourceMetricSelection[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateResourceMetricsConfigurationInputSchema: Schema<UpdateResourceMetricsConfigurationInput> =
  s.object<UpdateResourceMetricsConfigurationInput>(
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
