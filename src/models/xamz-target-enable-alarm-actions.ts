import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableAlarmActions = {
  GraniteServiceVersion20100801EnableAlarmActions: "GraniteServiceVersion20100801.EnableAlarmActions",
} as const;
export type XAmzTargetEnableAlarmActions =
  | (typeof XAmzTargetEnableAlarmActions)[keyof typeof XAmzTargetEnableAlarmActions]
  | (string & {});

export const xAmzTargetEnableAlarmActionsSchema: EnumSchema<XAmzTargetEnableAlarmActions> =
  s.enumOf<XAmzTargetEnableAlarmActions>(XAmzTargetEnableAlarmActions);
