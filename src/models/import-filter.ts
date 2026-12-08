import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportFilter = {
  /**
   * The start of the time range for events to import, expressed as the number of milliseconds after
   * Jan 1, 1970 00:00:00 UTC.
   */
  startEventTime?: number;
  /**
   * The end of the time range for events to import, expressed as the number of milliseconds after
   * Jan 1, 1970 00:00:00 UTC.
   */
  endEventTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importFilterSchema: Schema<ImportFilter> = s.object<ImportFilter>(
  {
    startEventTime: s.optional(s.int()),
    endEventTime: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
