import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deliveryDestinationConfigurationSchema,
  type DeliveryDestinationConfiguration,
} from "./delivery-destination-configuration.js";
import {
  deliveryDestinationTypePutDeliveryDestinationRequestSchema,
  type DeliveryDestinationTypePutDeliveryDestinationRequest,
} from "./delivery-destination-type-put-delivery-destination-request.js";
import {
  outputFormatPutDeliveryDestinationRequestSchema,
  type OutputFormatPutDeliveryDestinationRequest,
} from "./output-format-put-delivery-destination-request.js";

export type PutDeliveryDestinationRequest = {
  /**
   * A name for this delivery destination. This name must be unique for all delivery destinations in
   * your account.
   */
  name: string;
  /** The format for the logs that this delivery destination will receive. */
  outputFormat?: OutputFormatPutDeliveryDestinationRequest;
  deliveryDestinationConfiguration?: DeliveryDestinationConfiguration;
  /**
   * The type of delivery destination. This parameter specifies the target service where log data
   * will be delivered. Valid values include: S3 - Amazon S3 for long-term storage and analytics CWL
   * - CloudWatch Logs for centralized log management FH - Amazon Kinesis Data Firehose for
   * real-time data streaming XRAY - Amazon Web Services X-Ray for distributed tracing and
   * application monitoring The delivery destination type determines the format and configuration
   * options available for log delivery.
   */
  deliveryDestinationType?: DeliveryDestinationTypePutDeliveryDestinationRequest;
  /**
   * The ARN of an IAM role in your account that CloudWatch Logs assumes to deliver to this delivery
   * destination. The trust policy of the role must allow CloudWatch Logs to assume it. This
   * parameter is supported only for X-Ray trace delivery destinations.
   */
  roleArn?: string;
  /**
   * An optional list of key-value pairs to associate with the resource. For more information about
   * tagging, see Tagging Amazon Web Services resources
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDeliveryDestinationRequestSchema: Schema<PutDeliveryDestinationRequest> =
  s.object<PutDeliveryDestinationRequest>(
    {
      name: s.string(),
      outputFormat: s.optional(s.lazy(() => outputFormatPutDeliveryDestinationRequestSchema)),
      deliveryDestinationConfiguration: s.optional(s.lazy(() => deliveryDestinationConfigurationSchema)),
      deliveryDestinationType: s.optional(
        s.lazy(() => deliveryDestinationTypePutDeliveryDestinationRequestSchema),
      ),
      roleArn: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
