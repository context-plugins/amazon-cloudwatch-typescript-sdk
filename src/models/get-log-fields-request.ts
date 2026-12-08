import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLogFieldsRequest = {
  /** The name of the data source to retrieve log fields for. */
  dataSourceName: string;
  /** The type of the data source to retrieve log fields for. */
  dataSourceType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogFieldsRequestSchema: Schema<GetLogFieldsRequest> = s.object<GetLogFieldsRequest>(
  {
    dataSourceName: s.string(),
    dataSourceType: s.string(),
  },
  { additionalProperties: s.json() },
);
