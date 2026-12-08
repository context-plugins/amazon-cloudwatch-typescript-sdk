import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagFilter = {
  /** The tag key to filter on. */
  key: string;
  /**
   * An optional list of tag values to filter on. If you specify a filter that contains more than
   * one value for a key, the response returns log groups that match any of the specified values for
   * that key. If you don't specify values, the response returns all log groups that are tagged with
   * that key, with any or no value. Use * for wildcard matching. For example, prod* matches values
   * that start with prod. Use ! as a prefix for negation. For example, !prod matches values that
   * are not prod. Exact matching and negation are case-sensitive. Wildcard matching is
   * case-insensitive.
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagFilterSchema: Schema<TagFilter> = s.object<TagFilter>(
  {
    key: s.string(),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
