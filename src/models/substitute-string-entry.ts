import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SubstituteStringEntry = {
  /** The key to modify */
  source: string;
  /**
   * The regular expression string to be replaced. Special regex characters such as [ and ] must be
   * escaped using \\ when using double quotes and with \ when using single quotes. For more
   * information, see Class Pattern on the Oracle web site.
   */
  from: string;
  /** The string to be substituted for each match of from */
  to: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const substituteStringEntrySchema: Schema<SubstituteStringEntry> = s.object<SubstituteStringEntry>(
  {
    source: s.string(),
    from: s.string(),
    to: s.string(),
  },
  { additionalProperties: s.json() },
);
