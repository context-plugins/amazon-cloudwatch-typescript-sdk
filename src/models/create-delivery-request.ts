import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3DeliveryConfigurationSchema, type S3DeliveryConfiguration } from "./s3-delivery-configuration.js";

export type CreateDeliveryRequest = {
  /** The name of the delivery source to use for this delivery. */
  deliverySourceName: string;
  /** The ARN of the delivery destination to use for this delivery. */
  deliveryDestinationArn: string;
  /**
   * The list of record fields to be delivered to the destination, in order. If the delivery's log
   * source has mandatory fields, they must be included in this list.
   */
  recordFields?: string[];
  /**
   * The field delimiter to use between record fields when the final output format of a delivery is
   * in Plain, W3C, or Raw format.
   */
  fieldDelimiter?: string;
  s3DeliveryConfiguration?: S3DeliveryConfiguration;
  /**
   * An optional list of key-value pairs to associate with the resource. For more information about
   * tagging, see Tagging Amazon Web Services resources
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDeliveryRequestSchema: Schema<CreateDeliveryRequest> = s.object<CreateDeliveryRequest>(
  {
    deliverySourceName: s.string(),
    deliveryDestinationArn: s.string(),
    recordFields: s.optional(s.array(s.string())),
    fieldDelimiter: s.optional(s.string()),
    s3DeliveryConfiguration: s.optional(s.lazy(() => s3DeliveryConfigurationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
