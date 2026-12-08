import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Grok = {
  /**
   * The path to the field in the log event that you want to parse. If you omit this value, the
   * whole log message is parsed.
   */
  source?: string;
  /**
   * The grok pattern to match against the log event. For a list of supported grok patterns, see
   * Supported grok patterns.
   */
  match: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const grokSchema: Schema<Grok> = s.object<Grok>(
  {
    source: s.optional(s.string()),
    match: s.string(),
  },
  { additionalProperties: s.json() },
);
