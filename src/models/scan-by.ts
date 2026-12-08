import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specified whether to return the newest or oldest alarm history first. Specify TimestampDescending
 * to have the newest event history returned first, and specify TimestampAscending to have the
 * oldest history returned first.
 */
export const ScanBy = {
  TimestampDescending: "TimestampDescending",
  TimestampAscending: "TimestampAscending",
} as const;
export type ScanBy = (typeof ScanBy)[keyof typeof ScanBy] | (string & {});

export const scanBySchema: EnumSchema<ScanBy> = s.enumOf<ScanBy>(ScanBy);
