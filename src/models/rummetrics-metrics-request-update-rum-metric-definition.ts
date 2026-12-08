import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDefinitionRequestSchema, type MetricDefinitionRequest } from "./metric-definition-request.js";

export type RummetricsMetricsRequestUpdateRumMetricDefinition = {
  /**
   * The destination to send the metrics to. Valid values are CloudWatch and Evidently. If you
   * specify Evidently, you must also specify the ARN of the CloudWatchEvidently experiment that
   * will receive the metrics and an IAM role that has permission to write to the experiment.
   */
  destination: string;
  /**
   * This parameter is required if Destination is Evidently. If Destination is CloudWatch, do not
   * use this parameter. This parameter specifies the ARN of the Evidently experiment that is to
   * receive the metrics. You must have already defined this experiment as a valid destination. For
   * more information, see PutRumMetricsDestination.
   */
  destinationArn?: string;
  metricDefinition: MetricDefinitionRequest;
  /** The ID of the metric definition to update. */
  metricDefinitionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rummetricsMetricsRequestUpdateRumMetricDefinitionSchema: Schema<RummetricsMetricsRequestUpdateRumMetricDefinition> =
  s.object<RummetricsMetricsRequestUpdateRumMetricDefinition>(
    {
      destination: s.string(),
      destinationArn: s.optional(s.string()),
      metricDefinition: metricDefinitionRequestSchema,
      metricDefinitionId: s.string(),
      _keysMap: {
        destination: "Destination",
        destinationArn: "DestinationArn",
        metricDefinition: "MetricDefinition",
        metricDefinitionId: "MetricDefinitionId",
      },
    },
    { additionalProperties: s.json() },
  );
