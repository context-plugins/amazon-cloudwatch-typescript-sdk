import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeLookupTablesRequest = {
  /**
   * A prefix to filter lookup tables by name. Only tables whose names start with this prefix are
   * returned. If you don't specify a prefix, all tables in the account and Region are returned.
   */
  lookupTableNamePrefix?: string;
  /**
   * The maximum number of lookup tables to return in the response. The default value is 50 and the
   * maximum value is 100.
   */
  maxResults?: number;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLookupTablesRequestSchema: Schema<DescribeLookupTablesRequest> =
  s.object<DescribeLookupTablesRequest>(
    {
      lookupTableNamePrefix: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
