import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateLookupTableResponse = {
  /** The ARN of the lookup table that was updated. */
  lookupTableArn?: string;
  /**
   * The time when the lookup table was last updated, expressed as the number of milliseconds after
   * Jan 1, 1970 00:00:00 UTC.
   */
  lastUpdatedTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLookupTableResponseSchema: Schema<UpdateLookupTableResponse> =
  s.object<UpdateLookupTableResponse>(
    {
      lookupTableArn: s.optional(s.string()),
      lastUpdatedTime: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
