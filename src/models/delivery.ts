import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deliveryDestinationTypeSchema, type DeliveryDestinationType } from "./delivery-destination-type.js";
import { s3DeliveryConfigurationSchema, type S3DeliveryConfiguration } from "./s3-delivery-configuration.js";

export type Delivery = {
  /** The unique ID that identifies this delivery in your account. */
  id?: string;
  /** The Amazon Resource Name (ARN) that uniquely identifies this delivery. */
  arn?: string;
  /** The name of the delivery source that is associated with this delivery. */
  deliverySourceName?: string;
  /** The ARN of the delivery destination that is associated with this delivery. */
  deliveryDestinationArn?: string;
  /**
   * Displays whether the delivery destination associated with this delivery is CloudWatch Logs,
   * Amazon S3, Firehose, or X-Ray.
   */
  deliveryDestinationType?: DeliveryDestinationType;
  /** The record fields used in this delivery. */
  recordFields?: string[];
  /**
   * The field delimiter that is used between record fields when the final output format of a
   * delivery is in Plain, W3C, or Raw format.
   */
  fieldDelimiter?: string;
  s3DeliveryConfiguration?: S3DeliveryConfiguration;
  /** The tags that have been assigned to this delivery. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliverySchema: Schema<Delivery> = s.object<Delivery>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    deliverySourceName: s.optional(s.string()),
    deliveryDestinationArn: s.optional(s.string()),
    deliveryDestinationType: s.optional(s.lazy(() => deliveryDestinationTypeSchema)),
    recordFields: s.optional(s.array(s.string())),
    fieldDelimiter: s.optional(s.string()),
    s3DeliveryConfiguration: s.optional(s.lazy(() => s3DeliveryConfigurationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
