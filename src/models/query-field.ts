import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryField = {
  /**
   * The name of a field to query your application's Amazon CloudWatch Internet Monitor data for,
   * such as availability_score.
   */
  name?: string;
  /**
   * The data type for a query field, which must correspond to the field you're defining for
   * QueryField. For example, if the query field name is availability_score, the data type is float.
   */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryFieldSchema: Schema<QueryField> = s.object<QueryField>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
