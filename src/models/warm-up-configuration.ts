import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WarmUpConfiguration = {
  /**
   * The length of the warm-up period, in minutes. After you create or update the alarm, the alarm
   * stays in INSUFFICIENT_DATA for this duration. During this time, the alarm does not perform
   * alarm actions. You can change this value at any time, including after the warm-up period ends.
   * If you change it after the warm-up period ends, the new value does not restart the warm-up
   * period.
   */
  warmUpPeriodDurationInMinutes: number;
  /**
   * Specifies whether the alarm waits for the full warm-up period before it starts to evaluate. The
   * default is false. If true, the alarm waits the entire WarmUpPeriodDurationInMinutes before it
   * starts to evaluate, even if metric data arrives earlier. If false, the alarm ends the warm-up
   * period early. Evaluation begins as soon as the alarm has enough metric data to fill its
   * evaluation window.
   */
  onlyStartEvaluatingAfterWarmUpPeriodEnds?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const warmUpConfigurationSchema: Schema<WarmUpConfiguration> = s.object<WarmUpConfiguration>(
  {
    warmUpPeriodDurationInMinutes: s.int(),
    onlyStartEvaluatingAfterWarmUpPeriodEnds: s.optional(s.boolean()),
    _keysMap: {
      warmUpPeriodDurationInMinutes: "WarmUpPeriodDurationInMinutes",
      onlyStartEvaluatingAfterWarmUpPeriodEnds: "OnlyStartEvaluatingAfterWarmUpPeriodEnds",
    },
  },
  { additionalProperties: s.json() },
);
