import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DateTimeConverter = {
  /** The key to apply the date conversion to. */
  source: string;
  /** The JSON field to store the result in. */
  target: string;
  /**
   * The datetime format to use for the converted data in the target field. If you omit this, the
   * default of yyyy-MM-dd'T'HH:mm:ss.SSS'Z is used.
   */
  targetFormat?: string;
  /** A list of patterns to match against the source field. */
  matchPatterns: string[];
  /** The time zone of the source field. If you omit this, the default used is the UTC zone. */
  sourceTimezone?: string;
  /** The time zone of the target field. If you omit this, the default used is the UTC zone. */
  targetTimezone?: string;
  /** The locale of the source field. If you omit this, the default of locale.ROOT is used. */
  locale?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dateTimeConverterSchema: Schema<DateTimeConverter> = s.object<DateTimeConverter>(
  {
    source: s.string(),
    target: s.string(),
    targetFormat: s.optional(s.string()),
    matchPatterns: s.array(s.string()),
    sourceTimezone: s.optional(s.string()),
    targetTimezone: s.optional(s.string()),
    locale: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
