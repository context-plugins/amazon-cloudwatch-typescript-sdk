import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3DeliveryConfigurationSchema, type S3DeliveryConfiguration } from "./s3-delivery-configuration.js";

export type UpdateDeliveryConfigurationRequest = {
  /** The ID of the delivery to be updated by this request. */
  id: string;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDeliveryConfigurationRequestSchema: Schema<UpdateDeliveryConfigurationRequest> =
  s.object<UpdateDeliveryConfigurationRequest>(
    {
      id: s.string(),
      recordFields: s.optional(s.array(s.string())),
      fieldDelimiter: s.optional(s.string()),
      s3DeliveryConfiguration: s.optional(s.lazy(() => s3DeliveryConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
