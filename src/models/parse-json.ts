import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParseJson = {
  /**
   * Path to the field in the log event that will be parsed. Use dot notation to access child
   * fields. For example, store.book
   */
  source?: string;
  /**
   * The location to put the parsed key value pair into. If you omit this parameter, it is placed
   * under the root node.
   */
  destination?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parseJsonSchema: Schema<ParseJson> = s.object<ParseJson>(
  {
    source: s.optional(s.string()),
    destination: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
