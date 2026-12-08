import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DeliveryDestinationTypeDescribeConfigurationTemplatesRequest = {
  S3: "S3",
  Cwl: "CWL",
  Fh: "FH",
  Xray: "XRAY",
} as const;
export type DeliveryDestinationTypeDescribeConfigurationTemplatesRequest =
  | (typeof DeliveryDestinationTypeDescribeConfigurationTemplatesRequest)[keyof typeof DeliveryDestinationTypeDescribeConfigurationTemplatesRequest]
  | (string & {});

export const deliveryDestinationTypeDescribeConfigurationTemplatesRequestSchema: EnumSchema<DeliveryDestinationTypeDescribeConfigurationTemplatesRequest> =
  s.enumOf<DeliveryDestinationTypeDescribeConfigurationTemplatesRequest>(
    DeliveryDestinationTypeDescribeConfigurationTemplatesRequest,
  );
