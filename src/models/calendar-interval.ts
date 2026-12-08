import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  durationUnitCalendarIntervalSchema,
  type DurationUnitCalendarInterval,
} from "./duration-unit-calendar-interval.js";

export type CalendarInterval = {
  /**
   * The date and time when you want the first interval to start. Be sure to choose a time that
   * configures the intervals the way that you want. For example, if you want weekly intervals
   * starting on Mondays at 6 a.m., be sure to specify a start time that is a Monday at 6 a.m. When
   * used in a raw HTTP Query API, it is formatted as be epoch time in seconds. For example:
   * 1698778057 As soon as one calendar interval ends, another automatically begins.
   */
  startTime: string;
  /** Specifies the calendar interval unit. */
  durationUnit: DurationUnitCalendarInterval;
  /**
   * Specifies the duration of each calendar interval. For example, if Duration is 1 and
   * DurationUnit is MONTH, each interval is one month, aligned with the calendar.
   */
  duration: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendarIntervalSchema: Schema<CalendarInterval> = s.object<CalendarInterval>(
  {
    startTime: s.string(),
    durationUnit: durationUnitCalendarIntervalSchema,
    duration: s.int(),
    _keysMap: {
      startTime: "StartTime",
      durationUnit: "DurationUnit",
      duration: "Duration",
    },
  },
  { additionalProperties: s.json() },
);
