import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The order in which data points should be returned. TimestampDescending returns the newest data
 * first and paginates when the MaxDatapoints limit is reached. TimestampAscending returns the
 * oldest data first and paginates when the MaxDatapoints limit is reached. If you omit this
 * parameter, the default of TimestampDescending is used.
 */
export const ScanByGetMetricDataInput = {
  TimestampDescending: "TimestampDescending",
  TimestampAscending: "TimestampAscending",
} as const;
export type ScanByGetMetricDataInput =
  | (typeof ScanByGetMetricDataInput)[keyof typeof ScanByGetMetricDataInput]
  | (string & {});

export const scanByGetMetricDataInputSchema: EnumSchema<ScanByGetMetricDataInput> =
  s.enumOf<ScanByGetMetricDataInput>(ScanByGetMetricDataInput);
