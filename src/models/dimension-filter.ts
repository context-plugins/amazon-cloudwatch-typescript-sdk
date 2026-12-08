import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DimensionFilter = {
  /** The dimension name to be matched. */
  name: string;
  /** The value of the dimension to be matched. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dimensionFilterSchema: Schema<DimensionFilter> = s.object<DimensionFilter>(
  {
    name: s.string(),
    value: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
