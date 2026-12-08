import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteKeys = {
  /** The list of keys to delete. */
  withKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteKeysSchema: Schema<DeleteKeys> = s.object<DeleteKeys>(
  {
    withKeys: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
