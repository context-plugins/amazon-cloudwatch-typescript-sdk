import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addKeyEntrySchema, type AddKeyEntry } from "./add-key-entry.js";

export type AddKeys = {
  /**
   * An array of objects, where each object contains the information about one key to add to the log
   * event.
   */
  entries: AddKeyEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addKeysSchema: Schema<AddKeys> = s.object<AddKeys>(
  {
    entries: s.array(s.lazy(() => addKeyEntrySchema)),
  },
  { additionalProperties: s.json() },
);
