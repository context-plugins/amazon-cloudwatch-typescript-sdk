import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataSourceFilter = {
  /** The name pattern to filter data sources by. */
  name: string;
  /** The type pattern to filter data sources by. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceFilterSchema: Schema<DataSourceFilter> = s.object<DataSourceFilter>(
  {
    name: s.string(),
    type: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
