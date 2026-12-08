import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeliveryDestinationConfiguration = {
  /**
   * The ARN of the Amazon Web Services destination that this delivery destination represents. That
   * Amazon Web Services destination can be a log group in CloudWatch Logs, an Amazon S3 bucket, or
   * a delivery stream in Firehose.
   */
  destinationResourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliveryDestinationConfigurationSchema: Schema<DeliveryDestinationConfiguration> =
  s.object<DeliveryDestinationConfiguration>(
    {
      destinationResourceArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
