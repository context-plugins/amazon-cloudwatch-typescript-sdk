import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpperCaseString = {
  /** The array of containing the keys of the field to convert to uppercase. */
  withKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const upperCaseStringSchema: Schema<UpperCaseString> = s.object<UpperCaseString>(
  {
    withKeys: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
