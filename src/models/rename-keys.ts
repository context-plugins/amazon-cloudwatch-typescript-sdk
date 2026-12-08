import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { renameKeyEntrySchema, type RenameKeyEntry } from "./rename-key-entry.js";

export type RenameKeys = {
  /**
   * An array of RenameKeyEntry objects, where each object contains the information about a single
   * key to rename.
   */
  entries: RenameKeyEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const renameKeysSchema: Schema<RenameKeys> = s.object<RenameKeys>(
  {
    entries: s.array(s.lazy(() => renameKeyEntrySchema)),
  },
  { additionalProperties: s.json() },
);
