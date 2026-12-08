import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format for the logs that this delivery destination will receive. */
export const OutputFormatPutDeliveryDestinationRequest = {
  Json: "json",
  Plain: "plain",
  W3C: "w3c",
  Raw: "raw",
  Parquet: "parquet",
} as const;
export type OutputFormatPutDeliveryDestinationRequest =
  | (typeof OutputFormatPutDeliveryDestinationRequest)[keyof typeof OutputFormatPutDeliveryDestinationRequest]
  | (string & {});

export const outputFormatPutDeliveryDestinationRequestSchema: EnumSchema<OutputFormatPutDeliveryDestinationRequest> =
  s.enumOf<OutputFormatPutDeliveryDestinationRequest>(OutputFormatPutDeliveryDestinationRequest);
