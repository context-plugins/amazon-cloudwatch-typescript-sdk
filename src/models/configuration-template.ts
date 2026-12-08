import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allowedOutputFormatSchema, type AllowedOutputFormat } from "./allowed-output-format.js";
import {
  configurationTemplateDeliveryConfigValuesSchema,
  type ConfigurationTemplateDeliveryConfigValues,
} from "./configuration-template-delivery-config-values.js";
import {
  deliveryDestinationTypeAmazonCloudWatchOperationsApiSchema,
  type DeliveryDestinationTypeAmazonCloudWatchOperationsApi,
} from "./delivery-destination-type-amazon-cloud-watch-operations-api.js";
import {
  deliverySourceConfigurationSchemaSchema,
  type DeliverySourceConfigurationSchema,
} from "./delivery-source-configuration-schema.js";
import { recordFieldSchema, type RecordField } from "./record-field.js";
import { s3TablesIntegrationSchema, type S3TablesIntegration } from "./s3-tables-integration.js";

export type ConfigurationTemplate = {
  /**
   * A string specifying which service this configuration template applies to. For more information
   * about supported services see Enable logging from Amazon Web Services services..
   */
  service?: string;
  /** A string specifying which log type this configuration template applies to. */
  logType?: string;
  /** A string specifying which resource type this configuration template applies to. */
  resourceType?: string;
  /** A string specifying which destination type this configuration template applies to. */
  deliveryDestinationType?: DeliveryDestinationTypeAmazonCloudWatchOperationsApi;
  defaultDeliveryConfigValues?: ConfigurationTemplateDeliveryConfigValues;
  /**
   * The allowed fields that a caller can use in the recordFields parameter of a CreateDelivery or
   * UpdateDeliveryConfiguration operation.
   */
  allowedFields?: RecordField[];
  /** The list of delivery destination output formats that are supported by this log source. */
  allowedOutputFormats?: AllowedOutputFormat[];
  /**
   * The action permissions that a caller needs to have to be able to successfully create a delivery
   * source on the desired resource type when calling PutDeliverySource.
   */
  allowedActionForAllowVendedLogsDeliveryForResource?: string;
  /**
   * The valid values that a caller can use as field delimiters when calling CreateDelivery or
   * UpdateDeliveryConfiguration on a delivery that delivers in Plain, W3C, or Raw format.
   */
  allowedFieldDelimiters?: string[];
  /**
   * The list of variable fields that can be used in the suffix path of a delivery that delivers to
   * an S3 bucket.
   */
  allowedSuffixPathFields?: string[];
  /**
   * The schema of the delivery source configuration that is available for this log type. Each
   * element describes a configuration that can be set when calling PutDeliverySource, including the
   * configuration name, type, and default value.
   */
  deliverySourceConfiguration?: DeliverySourceConfigurationSchema[];
  s3TablesIntegration?: S3TablesIntegration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configurationTemplateSchema: Schema<ConfigurationTemplate> = s.object<ConfigurationTemplate>(
  {
    service: s.optional(s.string()),
    logType: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    deliveryDestinationType: s.optional(
      s.lazy(() => deliveryDestinationTypeAmazonCloudWatchOperationsApiSchema),
    ),
    defaultDeliveryConfigValues: s.optional(s.lazy(() => configurationTemplateDeliveryConfigValuesSchema)),
    allowedFields: s.optional(s.array(s.lazy(() => recordFieldSchema))),
    allowedOutputFormats: s.optional(s.array(s.lazy(() => allowedOutputFormatSchema))),
    allowedActionForAllowVendedLogsDeliveryForResource: s.optional(s.string()),
    allowedFieldDelimiters: s.optional(s.array(s.string())),
    allowedSuffixPathFields: s.optional(s.array(s.string())),
    deliverySourceConfiguration: s.optional(s.array(s.lazy(() => deliverySourceConfigurationSchemaSchema))),
    s3TablesIntegration: s.optional(s.lazy(() => s3TablesIntegrationSchema)),
  },
  { additionalProperties: s.json() },
);
