import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateLookupTable = {
  Logs20140328UpdateLookupTable: "Logs_20140328.UpdateLookupTable",
} as const;
export type XAmzTargetUpdateLookupTable =
  | (typeof XAmzTargetUpdateLookupTable)[keyof typeof XAmzTargetUpdateLookupTable]
  | (string & {});

export const xAmzTargetUpdateLookupTableSchema: EnumSchema<XAmzTargetUpdateLookupTable> =
  s.enumOf<XAmzTargetUpdateLookupTable>(XAmzTargetUpdateLookupTable);
