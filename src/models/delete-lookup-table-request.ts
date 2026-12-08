import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLookupTableRequest = {
  /** The ARN of the lookup table to delete. */
  lookupTableArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLookupTableRequestSchema: Schema<DeleteLookupTableRequest> =
  s.object<DeleteLookupTableRequest>(
    {
      lookupTableArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
