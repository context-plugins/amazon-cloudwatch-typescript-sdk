import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A string specifying which destination type this configuration template applies to. */
export const DeliveryDestinationTypeAmazonCloudWatchOperationsApi = {
  S3: "S3",
  Cwl: "CWL",
  Fh: "FH",
  Xray: "XRAY",
} as const;
export type DeliveryDestinationTypeAmazonCloudWatchOperationsApi =
  | (typeof DeliveryDestinationTypeAmazonCloudWatchOperationsApi)[keyof typeof DeliveryDestinationTypeAmazonCloudWatchOperationsApi]
  | (string & {});

export const deliveryDestinationTypeAmazonCloudWatchOperationsApiSchema: EnumSchema<DeliveryDestinationTypeAmazonCloudWatchOperationsApi> =
  s.enumOf<DeliveryDestinationTypeAmazonCloudWatchOperationsApi>(
    DeliveryDestinationTypeAmazonCloudWatchOperationsApi,
  );
