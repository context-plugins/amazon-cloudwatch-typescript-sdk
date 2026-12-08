import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logFieldTypeSchema, type LogFieldType } from "./log-field-type.js";

export type LogFieldsListItem = {
  /** The name of the log field. */
  logFieldName?: string;
  logFieldType?: LogFieldType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logFieldsListItemSchema: Schema<LogFieldsListItem> = s.object<LogFieldsListItem>(
  {
    logFieldName: s.optional(s.string()),
    logFieldType: s.optional(s.lazy(() => logFieldTypeSchema)),
  },
  { additionalProperties: s.json() },
);
