import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Range = {
  /**
   * The start time of the range to exclude. The format is yyyy-MM-dd'T'HH:mm:ss. For example,
   * 2019-07-01T23:59:59.
   */
  startTime: Date;
  /**
   * The end time of the range to exclude. The format is yyyy-MM-dd'T'HH:mm:ss. For example,
   * 2019-07-01T23:59:59.
   */
  endTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rangeSchema: Schema<Range> = s.object<Range>(
  {
    startTime: s.dateTime(),
    endTime: s.dateTime(),
    _keysMap: {
      startTime: "StartTime",
      endTime: "EndTime",
    },
  },
  { additionalProperties: s.json() },
);
