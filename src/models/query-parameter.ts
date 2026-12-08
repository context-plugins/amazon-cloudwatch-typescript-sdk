import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueryParameter = {
  /**
   * The name of the query parameter. A query parameter name must start with a letter or underscore,
   * and contain only letters, digits, and underscores.
   */
  name: string;
  /**
   * The default value to use for this query parameter if no value is supplied at execution time.
   */
  defaultValue?: string;
  /** A description of the query parameter that explains its purpose or expected values. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryParameterSchema: Schema<QueryParameter> = s.object<QueryParameter>(
  {
    name: s.string(),
    defaultValue: s.optional(s.string()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
