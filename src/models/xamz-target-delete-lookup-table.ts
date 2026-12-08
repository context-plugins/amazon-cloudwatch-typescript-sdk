import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLookupTable = {
  Logs20140328DeleteLookupTable: "Logs_20140328.DeleteLookupTable",
} as const;
export type XAmzTargetDeleteLookupTable =
  | (typeof XAmzTargetDeleteLookupTable)[keyof typeof XAmzTargetDeleteLookupTable]
  | (string & {});

export const xAmzTargetDeleteLookupTableSchema: EnumSchema<XAmzTargetDeleteLookupTable> =
  s.enumOf<XAmzTargetDeleteLookupTable>(XAmzTargetDeleteLookupTable);
