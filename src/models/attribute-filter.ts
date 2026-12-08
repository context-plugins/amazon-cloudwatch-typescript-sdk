import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributeFilter = {
  /** The name of the attribute to filter by, such as Platform, Environment, or BusinessUnit. */
  attributeFilterName: string;
  /**
   * An array of values to match for the specified attribute. Services that have any of these values
   * for the attribute will be included in the results.
   */
  attributeFilterValues: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeFilterSchema: Schema<AttributeFilter> = s.object<AttributeFilter>(
  {
    attributeFilterName: s.string(),
    attributeFilterValues: s.array(s.string()),
    _keysMap: {
      attributeFilterName: "AttributeFilterName",
      attributeFilterValues: "AttributeFilterValues",
    },
  },
  { additionalProperties: s.json() },
);
