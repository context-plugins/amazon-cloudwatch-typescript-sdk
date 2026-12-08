import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Csv = {
  /**
   * The character used used as a text qualifier for a single column of data. If you omit this, the
   * double quotation mark " character is used.
   */
  quoteCharacter?: string;
  /**
   * The character used to separate each column in the original comma-separated value log event. If
   * you omit this, the processor looks for the comma , character as the delimiter.
   */
  delimiter?: string;
  /**
   * An array of names to use for the columns in the transformed log event. If you omit this,
   * default column names ([column_1, column_2 ...]) are used.
   */
  columns?: string[];
  /**
   * The path to the field in the log event that has the comma separated values to be parsed. If you
   * omit this value, the whole log message is processed.
   */
  source?: string;
  /**
   * The path to the parent field to put transformed key value pairs under. If you omit this value,
   * the key value pairs will be placed under the root node.
   */
  destination?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const csvSchema: Schema<Csv> = s.object<Csv>(
  {
    quoteCharacter: s.optional(s.string()),
    delimiter: s.optional(s.string()),
    columns: s.optional(s.array(s.string())),
    source: s.optional(s.string()),
    destination: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
