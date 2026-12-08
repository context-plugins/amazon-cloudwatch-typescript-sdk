import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LowerCaseString = {
  /** The array caontaining the keys of the fields to convert to lowercase. */
  withKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lowerCaseStringSchema: Schema<LowerCaseString> = s.object<LowerCaseString>(
  {
    withKeys: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
