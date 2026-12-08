import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLookupTableResponse = {
  /** The ARN of the lookup table that was created. */
  lookupTableArn?: string;
  /**
   * The time when the lookup table was created, expressed as the number of milliseconds after Jan
   * 1, 1970 00:00:00 UTC.
   */
  createdAt?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLookupTableResponseSchema: Schema<CreateLookupTableResponse> =
  s.object<CreateLookupTableResponse>(
    {
      lookupTableArn: s.optional(s.string()),
      createdAt: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
