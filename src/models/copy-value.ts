import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { copyValueEntrySchema, type CopyValueEntry } from "./copy-value-entry.js";

export type CopyValue = {
  /**
   * An array of CopyValueEntry objects, where each object contains the information about one field
   * value to copy.
   */
  entries: CopyValueEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copyValueSchema: Schema<CopyValue> = s.object<CopyValue>(
  {
    entries: s.array(s.lazy(() => copyValueEntrySchema)),
  },
  { additionalProperties: s.json() },
);
