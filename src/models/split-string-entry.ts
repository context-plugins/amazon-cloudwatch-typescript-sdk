import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SplitStringEntry = {
  /** The key of the field to split. */
  source: string;
  /** The separator characters to split the string entry on. */
  delimiter: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const splitStringEntrySchema: Schema<SplitStringEntry> = s.object<SplitStringEntry>(
  {
    source: s.string(),
    delimiter: s.string(),
  },
  { additionalProperties: s.json() },
);
