import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLookupTableResponse = {
  /** The ARN of the lookup table. */
  lookupTableArn?: string;
  /** The name of the lookup table. */
  lookupTableName?: string;
  /** The description of the lookup table. */
  description?: string;
  /** The full CSV content of the lookup table. */
  tableBody?: string;
  /** The size of the lookup table in bytes. */
  sizeBytes?: number;
  /**
   * The time when the lookup table was last updated, expressed as the number of milliseconds after
   * Jan 1, 1970 00:00:00 UTC.
   */
  lastUpdatedTime?: number;
  /** The ARN of the KMS key used to encrypt the lookup table data, if applicable. */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLookupTableResponseSchema: Schema<GetLookupTableResponse> = s.object<GetLookupTableResponse>(
  {
    lookupTableArn: s.optional(s.string()),
    lookupTableName: s.optional(s.string()),
    description: s.optional(s.string()),
    tableBody: s.optional(s.string()),
    sizeBytes: s.optional(s.int()),
    lastUpdatedTime: s.optional(s.int()),
    kmsKeyId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
