import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deliveryDestinationConfigurationSchema,
  type DeliveryDestinationConfiguration,
} from "./delivery-destination-configuration.js";
import {
  deliveryDestinationTypeAmazonCloudWatchDeliveryDestinationApiSchema,
  type DeliveryDestinationTypeAmazonCloudWatchDeliveryDestinationApi,
} from "./delivery-destination-type-amazon-cloud-watch-delivery-destination-api.js";
import { outputFormatSchema, type OutputFormat } from "./output-format.js";

export type DeliveryDestination = {
  /** The name of this delivery destination. */
  name?: string;
  /** The Amazon Resource Name (ARN) that uniquely identifies this delivery destination. */
  arn?: string;
  /**
   * Displays whether this delivery destination is CloudWatch Logs, Amazon S3, Firehose, or X-Ray.
   */
  deliveryDestinationType?: DeliveryDestinationTypeAmazonCloudWatchDeliveryDestinationApi;
  /** The format of the logs that are sent to this delivery destination. */
  outputFormat?: OutputFormat;
  deliveryDestinationConfiguration?: DeliveryDestinationConfiguration;
  /**
   * The ARN of the IAM role that CloudWatch Logs assumes to deliver to this delivery destination.
   * This field is present only for X-Ray trace delivery destinations that were created with a role.
   */
  roleArn?: string;
  /** The tags that have been assigned to this delivery destination. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliveryDestinationSchema: Schema<DeliveryDestination> = s.object<DeliveryDestination>(
  {
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    deliveryDestinationType: s.optional(
      s.lazy(() => deliveryDestinationTypeAmazonCloudWatchDeliveryDestinationApiSchema),
    ),
    outputFormat: s.optional(s.lazy(() => outputFormatSchema)),
    deliveryDestinationConfiguration: s.optional(s.lazy(() => deliveryDestinationConfigurationSchema)),
    roleArn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
