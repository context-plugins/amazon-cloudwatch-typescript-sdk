import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParseCloudfront = {
  /**
   * Omit this parameter and the whole log message will be processed by this processor. No other
   * value than \@message is allowed for source.
   */
  source?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parseCloudfrontSchema: Schema<ParseCloudfront> = s.object<ParseCloudfront>(
  {
    source: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
