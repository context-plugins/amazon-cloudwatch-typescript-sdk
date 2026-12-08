import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retryConfigInputSchema, type RetryConfigInput } from "./retry-config-input.js";

export type CanaryScheduleInput = {
  /**
   * A rate expression or a cron expression that defines how often the canary is to run. For a rate
   * expression, The syntax is rate(number unit). unit can be minute, minutes, or hour. For example,
   * rate(1 minute) runs the canary once a minute, rate(10 minutes) runs it once every 10 minutes,
   * and rate(1 hour) runs it once every hour. You can specify a frequency between rate(1 minute)
   * and rate(1 hour). Specifying rate(0 minute) or rate(0 hour) is a special value that causes the
   * canary to run only once when it is started. Use cron(expression) to specify a cron expression.
   * You can't schedule a canary to w
   */
  expression: string;
  /**
   * How long, in seconds, for the canary to continue making regular runs according to the schedule
   * in the Expression value. If you specify 0, the canary continues making runs until you stop it.
   * If you omit this field, the default of 0 is used.
   */
  durationInSeconds?: number;
  retryConfig?: RetryConfigInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryScheduleInputSchema: Schema<CanaryScheduleInput> = s.object<CanaryScheduleInput>(
  {
    expression: s.string(),
    durationInSeconds: s.optional(s.int()),
    retryConfig: s.optional(s.lazy(() => retryConfigInputSchema)),
    _keysMap: {
      expression: "Expression",
      durationInSeconds: "DurationInSeconds",
      retryConfig: "RetryConfig",
    },
  },
  { additionalProperties: s.json() },
);
