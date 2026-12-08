import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDashboard = {
  GraniteServiceVersion20100801GetDashboard: "GraniteServiceVersion20100801.GetDashboard",
} as const;
export type XAmzTargetGetDashboard =
  | (typeof XAmzTargetGetDashboard)[keyof typeof XAmzTargetGetDashboard]
  | (string & {});

export const xAmzTargetGetDashboardSchema: EnumSchema<XAmzTargetGetDashboard> =
  s.enumOf<XAmzTargetGetDashboard>(XAmzTargetGetDashboard);
