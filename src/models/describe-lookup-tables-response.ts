import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lookupTableSchema, type LookupTable } from "./lookup-table.js";

export type DescribeLookupTablesResponse = {
  /** An array of structures, where each structure contains metadata about one lookup table. */
  lookupTables?: LookupTable[];
  /** The token to use when requesting the next set of items. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLookupTablesResponseSchema: Schema<DescribeLookupTablesResponse> =
  s.object<DescribeLookupTablesResponse>(
    {
      lookupTables: s.optional(s.array(s.lazy(() => lookupTableSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
