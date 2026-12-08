import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CopyValueEntry = {
  /** The key to copy. */
  source: string;
  /** The key of the field to copy the value to. */
  target: string;
  /**
   * Specifies whether to overwrite the value if the destination key already exists. If you omit
   * this, the default is false.
   */
  overwriteIfExists?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copyValueEntrySchema: Schema<CopyValueEntry> = s.object<CopyValueEntry>(
  {
    source: s.string(),
    target: s.string(),
    overwriteIfExists: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
