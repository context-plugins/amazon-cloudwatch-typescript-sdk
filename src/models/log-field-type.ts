import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logFieldsListItemSchema, type LogFieldsListItem } from "./log-fields-list-item.js";

export type LogFieldType = {
  /** The data type of the log field. */
  type?: string;
  element?: LogFieldType;
  /** For complex types, contains the nested field definitions. */
  fields?: LogFieldsListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logFieldTypeSchema: Schema<LogFieldType> = s.object<LogFieldType>(
  {
    type: s.optional(s.string()),
    element: s.optional(s.lazy(() => logFieldTypeSchema)),
    fields: s.optional(s.array(s.lazy(() => logFieldsListItemSchema))),
  },
  { additionalProperties: s.json() },
);
