import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RummetricsMetricsdestinationRequest = {
  /**
   * Defines the destination to send the metrics to. Valid values are CloudWatch and Evidently. If
   * you specify Evidently, you must also specify the ARN of the CloudWatchEvidently experiment that
   * is to be the destination and an IAM role that has permission to write to the experiment.
   */
  destination: string;
  /**
   * Use this parameter only if Destination is Evidently. This parameter specifies the ARN of the
   * Evidently experiment that will receive the extended metrics.
   */
  destinationArn?: string;
  /**
   * This parameter is required if Destination is Evidently. If Destination is CloudWatch, don't use
   * this parameter. This parameter specifies the ARN of an IAM role that RUM will assume to write
   * to the Evidently experiment that you are sending metrics to. This role must have permission to
   * write to that experiment. If you specify this parameter, you must be signed on to a role that
   * has PassRole permissions attached to it, to allow the role to be passed. The
   * CloudWatchAmazonCloudWatchRUMFullAccess policy doesn't include PassRole permissions.
   */
  iamRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rummetricsMetricsdestinationRequestSchema: Schema<RummetricsMetricsdestinationRequest> =
  s.object<RummetricsMetricsdestinationRequest>(
    {
      destination: s.string(),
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
