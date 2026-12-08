import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logGroupFieldSchema, type LogGroupField } from "./log-group-field.js";

export type GetLogGroupFieldsResponse = {
  /**
   * The array of fields found in the query. Each object in the array contains the name of the
   * field, along with the percentage of time it appeared in the log events that were queried.
   */
  logGroupFields?: LogGroupField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogGroupFieldsResponseSchema: Schema<GetLogGroupFieldsResponse> =
  s.object<GetLogGroupFieldsResponse>(
    {
      logGroupFields: s.optional(s.array(s.lazy(() => logGroupFieldSchema))),
    },
    { additionalProperties: s.json() },
  );
