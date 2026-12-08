import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLookupTable = {
  Logs20140328GetLookupTable: "Logs_20140328.GetLookupTable",
} as const;
export type XAmzTargetGetLookupTable =
  | (typeof XAmzTargetGetLookupTable)[keyof typeof XAmzTargetGetLookupTable]
  | (string & {});

export const xAmzTargetGetLookupTableSchema: EnumSchema<XAmzTargetGetLookupTable> =
  s.enumOf<XAmzTargetGetLookupTable>(XAmzTargetGetLookupTable);
