import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logFieldsListItemSchema, type LogFieldsListItem } from "./log-fields-list-item.js";

export type GetLogFieldsResponse = {
  /**
   * The list of log fields for the specified data source, including field names and their data
   * types.
   */
  logFields?: LogFieldsListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogFieldsResponseSchema: Schema<GetLogFieldsResponse> = s.object<GetLogFieldsResponse>(
  {
    logFields: s.optional(s.array(s.lazy(() => logFieldsListItemSchema))),
  },
  { additionalProperties: s.json() },
);
