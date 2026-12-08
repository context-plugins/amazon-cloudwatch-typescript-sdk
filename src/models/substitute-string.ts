import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { substituteStringEntrySchema, type SubstituteStringEntry } from "./substitute-string-entry.js";

export type SubstituteString = {
  /**
   * An array of objects, where each object contains the information about one key to match and
   * replace.
   */
  entries: SubstituteStringEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const substituteStringSchema: Schema<SubstituteString> = s.object<SubstituteString>(
  {
    entries: s.array(s.lazy(() => substituteStringEntrySchema)),
  },
  { additionalProperties: s.json() },
);
