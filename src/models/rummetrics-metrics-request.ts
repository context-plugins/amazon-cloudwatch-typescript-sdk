import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDefinitionRequestSchema, type MetricDefinitionRequest } from "./metric-definition-request.js";

export type RummetricsMetricsRequest = {
  /**
   * The destination to send the metrics to. Valid values are CloudWatch and Evidently. If you
   * specify Evidently, you must also specify the Amazon Resource Name (ARN) of the
   * CloudWatchEvidently experiment that will receive the metrics and an IAM role that has
   * permission to write to the experiment.
   */
  destination: string;
  /**
   * This parameter is required if Destination is Evidently. If Destination is CloudWatch, do not
   * use this parameter. This parameter specifies the ARN of the Evidently experiment that is to
   * receive the metrics. You must have already defined this experiment as a valid destination. For
   * more information, see PutRumMetricsDestination.
   */
  destinationArn?: string;
  /** An array of structures which define the metrics that you want to send. */
  metricDefinitions: MetricDefinitionRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rummetricsMetricsRequestSchema: Schema<RummetricsMetricsRequest> =
  s.object<RummetricsMetricsRequest>(
    {
      destination: s.string(),
      destinationArn: s.optional(s.string()),
      metricDefinitions: s.array(s.lazy(() => metricDefinitionRequestSchema)),
      _keysMap: {
        destination: "Destination",
        destinationArn: "DestinationArn",
        metricDefinitions: "MetricDefinitions",
      },
    },
    { additionalProperties: s.json() },
  );
