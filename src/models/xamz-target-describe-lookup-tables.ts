import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeLookupTables = {
  Logs20140328DescribeLookupTables: "Logs_20140328.DescribeLookupTables",
} as const;
export type XAmzTargetDescribeLookupTables =
  | (typeof XAmzTargetDescribeLookupTables)[keyof typeof XAmzTargetDescribeLookupTables]
  | (string & {});

export const xAmzTargetDescribeLookupTablesSchema: EnumSchema<XAmzTargetDescribeLookupTables> =
  s.enumOf<XAmzTargetDescribeLookupTables>(XAmzTargetDescribeLookupTables);
