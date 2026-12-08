import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flattenedElementSchema, type FlattenedElement } from "./flattened-element.js";

export type ListToMap = {
  /** The key in the log event that has a list of objects that will be converted to a map. */
  source: string;
  /** The key of the field to be extracted as keys in the generated map */
  key: string;
  /**
   * If this is specified, the values that you specify in this parameter will be extracted from the
   * source objects and put into the values of the generated map. Otherwise, original objects in the
   * source list will be put into the values of the generated map.
   */
  valueKey?: string;
  /** The key of the field that will hold the generated map */
  target?: string;
  /**
   * A Boolean value to indicate whether the list will be flattened into single items. Specify true
   * to flatten the list. The default is false
   */
  flatten?: boolean;
  /**
   * If you set flatten to true, use flattenedElement to specify which element, first or last, to
   * keep. You must specify this parameter if flatten is true
   */
  flattenedElement?: FlattenedElement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listToMapSchema: Schema<ListToMap> = s.object<ListToMap>(
  {
    source: s.string(),
    key: s.string(),
    valueKey: s.optional(s.string()),
    target: s.optional(s.string()),
    flatten: s.optional(s.boolean()),
    flattenedElement: s.optional(s.lazy(() => flattenedElementSchema)),
  },
  { additionalProperties: s.json() },
);
