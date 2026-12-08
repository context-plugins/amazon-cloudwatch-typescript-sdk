import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopOTelEnrichment = {
  GraniteServiceVersion20100801StopOTelEnrichment: "GraniteServiceVersion20100801.StopOTelEnrichment",
} as const;
export type XAmzTargetStopOTelEnrichment =
  | (typeof XAmzTargetStopOTelEnrichment)[keyof typeof XAmzTargetStopOTelEnrichment]
  | (string & {});

export const xAmzTargetStopOTelEnrichmentSchema: EnumSchema<XAmzTargetStopOTelEnrichment> =
  s.enumOf<XAmzTargetStopOTelEnrichment>(XAmzTargetStopOTelEnrichment);
