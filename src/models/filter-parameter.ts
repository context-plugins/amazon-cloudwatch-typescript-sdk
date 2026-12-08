import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FilterParameter = {
  /**
   * A data field that you want to filter, to further scope your application's Internet Monitor data
   * in a repository that you created by running a query. A field might be city, for example. The
   * field must be one of the fields that was returned by the specific query that you used to create
   * the repository.
   */
  field?: string;
  /** The operator to use with the filter field and a value, such as not_equals. */
  operator?: string;
  /**
   * One or more values to be used, together with the specified operator, to filter data for a
   * query. For example, you could specify an array of values such as ["Seattle", "Redmond"]. Values
   * in the array are separated by commas.
   */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterParameterSchema: Schema<FilterParameter> = s.object<FilterParameter>(
  {
    field: s.optional(s.string()),
    operator: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
    _keysMap: {
      field: "Field",
      operator: "Operator",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
