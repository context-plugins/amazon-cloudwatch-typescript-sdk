import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParseKeyValue = {
  /**
   * Path to the field in the log event that will be parsed. Use dot notation to access child
   * fields. For example, store.book
   */
  source?: string;
  /** The destination field to put the extracted key-value pairs into */
  destination?: string;
  /**
   * The field delimiter string that is used between key-value pairs in the original log events. If
   * you omit this, the ampersand & character is used.
   */
  fieldDelimiter?: string;
  /**
   * The delimiter string to use between the key and value in each pair in the transformed log
   * event. If you omit this, the equal = character is used.
   */
  keyValueDelimiter?: string;
  /** If you want to add a prefix to all transformed keys, specify it here. */
  keyPrefix?: string;
  /**
   * A value to insert into the value field in the result, when a key-value pair is not successfully
   * split.
   */
  nonMatchValue?: string;
  /**
   * Specifies whether to overwrite the value if the destination key already exists. If you omit
   * this, the default is false.
   */
  overwriteIfExists?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parseKeyValueSchema: Schema<ParseKeyValue> = s.object<ParseKeyValue>(
  {
    source: s.optional(s.string()),
    destination: s.optional(s.string()),
    fieldDelimiter: s.optional(s.string()),
    keyValueDelimiter: s.optional(s.string()),
    keyPrefix: s.optional(s.string()),
    nonMatchValue: s.optional(s.string()),
    overwriteIfExists: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
