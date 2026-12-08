import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Displays whether the delivery destination associated with this delivery is CloudWatch Logs,
 * Amazon S3, Firehose, or X-Ray.
 */
export const DeliveryDestinationType = {
  S3: "S3",
  Cwl: "CWL",
  Fh: "FH",
  Xray: "XRAY",
} as const;
export type DeliveryDestinationType =
  | (typeof DeliveryDestinationType)[keyof typeof DeliveryDestinationType]
  | (string & {});

export const deliveryDestinationTypeSchema: EnumSchema<DeliveryDestinationType> =
  s.enumOf<DeliveryDestinationType>(DeliveryDestinationType);
