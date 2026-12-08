import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutDashboard = {
  GraniteServiceVersion20100801PutDashboard: "GraniteServiceVersion20100801.PutDashboard",
} as const;
export type XAmzTargetPutDashboard =
  | (typeof XAmzTargetPutDashboard)[keyof typeof XAmzTargetPutDashboard]
  | (string & {});

export const xAmzTargetPutDashboardSchema: EnumSchema<XAmzTargetPutDashboard> =
  s.enumOf<XAmzTargetPutDashboard>(XAmzTargetPutDashboard);
