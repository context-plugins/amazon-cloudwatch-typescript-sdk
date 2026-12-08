import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataSource = {
  /** The name of the data source. */
  name: string;
  /** The type of the data source. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceSchema: Schema<DataSource> = s.object<DataSource>(
  {
    name: s.string(),
    type: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
