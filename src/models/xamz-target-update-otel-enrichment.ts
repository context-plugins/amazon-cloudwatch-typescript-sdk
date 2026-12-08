import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateOTelEnrichment = {
  GraniteServiceVersion20100801UpdateOTelEnrichment: "GraniteServiceVersion20100801.UpdateOTelEnrichment",
} as const;
export type XAmzTargetUpdateOTelEnrichment =
  | (typeof XAmzTargetUpdateOTelEnrichment)[keyof typeof XAmzTargetUpdateOTelEnrichment]
  | (string & {});

export const xAmzTargetUpdateOTelEnrichmentSchema: EnumSchema<XAmzTargetUpdateOTelEnrichment> =
  s.enumOf<XAmzTargetUpdateOTelEnrichment>(XAmzTargetUpdateOTelEnrichment);
