import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { calendarIntervalSchema, type CalendarInterval } from "./calendar-interval.js";
import { rollingIntervalSchema, type RollingInterval } from "./rolling-interval.js";

/** Exactly one member is set. */
export type Interval = {
  rollingInterval?: RollingInterval;
  calendarInterval?: CalendarInterval;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intervalSchema: Schema<Interval> = s.object<Interval>(
  {
    rollingInterval: s.optional(s.lazy(() => rollingIntervalSchema)),
    calendarInterval: s.optional(s.lazy(() => calendarIntervalSchema)),
    _keysMap: {
      rollingInterval: "RollingInterval",
      calendarInterval: "CalendarInterval",
    },
  },
  { additionalProperties: s.json() },
);
