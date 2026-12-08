import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moveKeyEntrySchema, type MoveKeyEntry } from "./move-key-entry.js";

export type MoveKeys = {
  /** An array of objects, where each object contains the information about one key to move. */
  entries: MoveKeyEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const moveKeysSchema: Schema<MoveKeys> = s.object<MoveKeys>(
  {
    entries: s.array(s.lazy(() => moveKeyEntrySchema)),
  },
  { additionalProperties: s.json() },
);
