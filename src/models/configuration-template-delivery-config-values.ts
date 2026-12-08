import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3DeliveryConfigurationSchema, type S3DeliveryConfiguration } from "./s3-delivery-configuration.js";

export type ConfigurationTemplateDeliveryConfigValues = {
  /**
   * The default record fields that will be delivered when a list of record fields is not provided
   * in a CreateDelivery operation.
   */
  recordFields?: string[];
  /**
   * The default field delimiter that is used in a CreateDelivery operation when the field delimiter
   * is not specified in that operation. The field delimiter is used only when the final output
   * delivery is in Plain, W3C, or Raw format.
   */
  fieldDelimiter?: string;
  s3DeliveryConfiguration?: S3DeliveryConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationTemplateDeliveryConfigValuesSchema: Schema<ConfigurationTemplateDeliveryConfigValues> =
  s.object<ConfigurationTemplateDeliveryConfigValues>(
    {
      recordFields: s.optional(s.array(s.string())),
      fieldDelimiter: s.optional(s.string()),
      s3DeliveryConfiguration: s.optional(s.lazy(() => s3DeliveryConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
