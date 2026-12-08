import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryFilter = {
  /**
   * The name of a key to search for. The filter returns only the events that match the Name and
   * Values that you specify. Valid values for Name are Browser | Device | Country | Page | OS |
   * EventType | Invert
   */
  name?: string;
  /** The values of the Name that are to be be included in the returned results. */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryFilterSchema: Schema<QueryFilter> = s.object<QueryFilter>(
  {
    name: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
    _keysMap: {
      name: "Name",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
