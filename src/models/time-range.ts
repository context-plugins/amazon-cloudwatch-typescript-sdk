import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeRange = {
  /** The beginning of the time range to retrieve performance events from. */
  after: number;
  /**
   * The end of the time range to retrieve performance events from. If you omit this, the time range
   * extends to the time that this operation is performed.
   */
  before?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeRangeSchema: Schema<TimeRange> = s.object<TimeRange>(
  {
    after: s.int(),
    before: s.optional(s.int()),
    _keysMap: {
      after: "After",
      before: "Before",
    },
  },
  { additionalProperties: s.json() },
);
