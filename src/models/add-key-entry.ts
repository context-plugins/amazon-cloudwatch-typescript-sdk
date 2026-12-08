import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddKeyEntry = {
  /** The key of the new entry to be added to the log event */
  key: string;
  /** The value of the new entry to be added to the log event */
  value: string;
  /**
   * Specifies whether to overwrite the value if the key already exists in the log event. If you
   * omit this, the default is false.
   */
  overwriteIfExists?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addKeyEntrySchema: Schema<AddKeyEntry> = s.object<AddKeyEntry>(
  {
    key: s.string(),
    value: s.string(),
    overwriteIfExists: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
