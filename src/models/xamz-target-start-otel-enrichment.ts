import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartOTelEnrichment = {
  GraniteServiceVersion20100801StartOTelEnrichment: "GraniteServiceVersion20100801.StartOTelEnrichment",
} as const;
export type XAmzTargetStartOTelEnrichment =
  | (typeof XAmzTargetStartOTelEnrichment)[keyof typeof XAmzTargetStartOTelEnrichment]
  | (string & {});

export const xAmzTargetStartOTelEnrichmentSchema: EnumSchema<XAmzTargetStartOTelEnrichment> =
  s.enumOf<XAmzTargetStartOTelEnrichment>(XAmzTargetStartOTelEnrichment);
