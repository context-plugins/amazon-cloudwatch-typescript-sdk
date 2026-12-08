import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Displays whether this delivery destination is CloudWatch Logs, Amazon S3, Firehose, or X-Ray. */
export const DeliveryDestinationTypeAmazonCloudWatchDeliveryDestinationApi = {
  S3: "S3",
  Cwl: "CWL",
  Fh: "FH",
  Xray: "XRAY",
} as const;
export type DeliveryDestinationTypeAmazonCloudWatchDeliveryDestinationApi =
  | (typeof DeliveryDestinationTypeAmazonCloudWatchDeliveryDestinationApi)[keyof typeof DeliveryDestinationTypeAmazonCloudWatchDeliveryDestinationApi]
  | (string & {});

export const deliveryDestinationTypeAmazonCloudWatchDeliveryDestinationApiSchema: EnumSchema<DeliveryDestinationTypeAmazonCloudWatchDeliveryDestinationApi> =
  s.enumOf<DeliveryDestinationTypeAmazonCloudWatchDeliveryDestinationApi>(
    DeliveryDestinationTypeAmazonCloudWatchDeliveryDestinationApi,
  );
