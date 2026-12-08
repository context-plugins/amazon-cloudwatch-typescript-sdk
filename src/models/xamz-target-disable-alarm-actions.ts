import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableAlarmActions = {
  GraniteServiceVersion20100801DisableAlarmActions: "GraniteServiceVersion20100801.DisableAlarmActions",
} as const;
export type XAmzTargetDisableAlarmActions =
  | (typeof XAmzTargetDisableAlarmActions)[keyof typeof XAmzTargetDisableAlarmActions]
  | (string & {});

export const xAmzTargetDisableAlarmActionsSchema: EnumSchema<XAmzTargetDisableAlarmActions> =
  s.enumOf<XAmzTargetDisableAlarmActions>(XAmzTargetDisableAlarmActions);
