import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LogGroupField = {
  /** The name of a log field. */
  name?: string;
  /** The percentage of log events queried that contained the field. */
  percent?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logGroupFieldSchema: Schema<LogGroupField> = s.object<LogGroupField>(
  {
    name: s.optional(s.string()),
    percent: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
