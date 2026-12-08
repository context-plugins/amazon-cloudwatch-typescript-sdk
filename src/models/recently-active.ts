import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * To filter the results to show only metrics that have had data points published in the past three
 * hours, specify this parameter with a value of PT3H. This is the only valid value for this
 * parameter. The results that are returned are an approximation of the value you specify. There is
 * a low probability that the returned results include metrics with last published data as much as
 * 50 minutes more than the specified time interval.
 */
export const RecentlyActive = {
  Pt3H: "PT3H",
} as const;
export type RecentlyActive = (typeof RecentlyActive)[keyof typeof RecentlyActive] | (string & {});

export const recentlyActiveSchema: EnumSchema<RecentlyActive> = s.enumOf<RecentlyActive>(RecentlyActive);
