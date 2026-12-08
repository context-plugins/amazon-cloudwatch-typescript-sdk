import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { splitStringEntrySchema, type SplitStringEntry } from "./split-string-entry.js";

export type SplitString = {
  /**
   * An array of SplitStringEntry objects, where each object contains the information about one
   * field to split.
   */
  entries: SplitStringEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const splitStringSchema: Schema<SplitString> = s.object<SplitString>(
  {
    entries: s.array(s.lazy(() => splitStringEntrySchema)),
  },
  { additionalProperties: s.json() },
);
