import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Dimension = {
  /**
   * The name of the dimension. Dimension names must contain only ASCII characters, must include at
   * least one non-whitespace character, and cannot start with a colon (:). ASCII control characters
   * are not supported as part of dimension names.
   */
  name: string;
  /**
   * The value of the dimension. Dimension values must contain only ASCII characters and must
   * include at least one non-whitespace character. ASCII control characters are not supported as
   * part of dimension values.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dimensionSchema: Schema<Dimension> = s.object<Dimension>(
  {
    name: s.string(),
    value: s.string(),
    _keysMap: {
      name: "Name",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
