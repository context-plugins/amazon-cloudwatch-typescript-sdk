import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLookupTableRequest = {
  /** The ARN of the lookup table to retrieve. */
  lookupTableArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLookupTableRequestSchema: Schema<GetLookupTableRequest> = s.object<GetLookupTableRequest>(
  {
    lookupTableArn: s.string(),
  },
  { additionalProperties: s.json() },
);
