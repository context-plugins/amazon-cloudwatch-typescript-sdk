import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrimString = {
  /** The array containing the keys of the fields to trim. */
  withKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trimStringSchema: Schema<TrimString> = s.object<TrimString>(
  {
    withKeys: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
