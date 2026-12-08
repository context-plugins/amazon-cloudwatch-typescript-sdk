import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of delivery destination. This parameter specifies the target service where log data will
 * be delivered. Valid values include: S3 - Amazon S3 for long-term storage and analytics CWL -
 * CloudWatch Logs for centralized log management FH - Amazon Kinesis Data Firehose for real-time
 * data streaming XRAY - Amazon Web Services X-Ray for distributed tracing and application
 * monitoring The delivery destination type determines the format and configuration options
 * available for log delivery.
 */
export const DeliveryDestinationTypePutDeliveryDestinationRequest = {
  S3: "S3",
  Cwl: "CWL",
  Fh: "FH",
  Xray: "XRAY",
} as const;
export type DeliveryDestinationTypePutDeliveryDestinationRequest =
  | (typeof DeliveryDestinationTypePutDeliveryDestinationRequest)[keyof typeof DeliveryDestinationTypePutDeliveryDestinationRequest]
  | (string & {});

export const deliveryDestinationTypePutDeliveryDestinationRequestSchema: EnumSchema<DeliveryDestinationTypePutDeliveryDestinationRequest> =
  s.enumOf<DeliveryDestinationTypePutDeliveryDestinationRequest>(
    DeliveryDestinationTypePutDeliveryDestinationRequest,
  );
