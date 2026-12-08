import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricDestinationSummary = {
  /** Specifies whether the destination is CloudWatch or Evidently. */
  destination?: string;
  /**
   * If the destination is Evidently, this specifies the ARN of the Evidently experiment that
   * receives the metrics.
   */
  destinationArn?: string;
  /**
   * This field appears only when the destination is Evidently. It specifies the ARN of the IAM role
   * that is used to write to the Evidently experiment that receives the metrics.
   */
  iamRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricDestinationSummarySchema: Schema<MetricDestinationSummary> =
  s.object<MetricDestinationSummary>(
    {
      destination: s.optional(s.string()),
      destinationArn: s.optional(s.string()),
      iamRoleArn: s.optional(s.string()),
      _keysMap: {
        destination: "Destination",
        destinationArn: "DestinationArn",
        iamRoleArn: "IamRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
