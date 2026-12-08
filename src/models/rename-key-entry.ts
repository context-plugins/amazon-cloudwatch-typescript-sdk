import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RenameKeyEntry = {
  /** The key to rename */
  key: string;
  /** The string to use for the new key name */
  renameTo: string;
  /**
   * Specifies whether to overwrite the existing value if the destination key already exists. The
   * default is false
   */
  overwriteIfExists?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const renameKeyEntrySchema: Schema<RenameKeyEntry> = s.object<RenameKeyEntry>(
  {
    key: s.string(),
    renameTo: s.string(),
    overwriteIfExists: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
