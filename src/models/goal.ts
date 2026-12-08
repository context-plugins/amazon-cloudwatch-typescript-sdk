import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { intervalSchema, type Interval } from "./interval.js";

export type Goal = {
  /** Exactly one member is set. */
  interval?: Interval;
  /**
   * The threshold that determines if the goal is being met. If this is a period-based SLO, the
   * attainment goal is the percentage of good periods that meet the threshold requirements to the
   * total periods within the interval. For example, an attainment goal of 99.9% means that within
   * your interval, you are targeting 99.9% of the periods to be in healthy state. If this is a
   * request-based SLO, the attainment goal is the percentage of requests that must be successful to
   * meet the attainment goal. If you omit this parameter, 99 is used to represent 99% as the
   * attainment goal.
   */
  attainmentGoal?: number;
  /**
   * The percentage of remaining budget over total budget that you want to get warnings for. If you
   * omit this parameter, the default of 50.0 is used.
   */
  warningThreshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const goalSchema: Schema<Goal> = s.object<Goal>(
  {
    interval: s.optional(s.lazy(() => intervalSchema)),
    attainmentGoal: s.optional(s.float64()),
    warningThreshold: s.optional(s.float64()),
    _keysMap: {
      interval: "Interval",
      attainmentGoal: "AttainmentGoal",
      warningThreshold: "WarningThreshold",
    },
  },
  { additionalProperties: s.json() },
);
