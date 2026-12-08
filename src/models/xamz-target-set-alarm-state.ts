import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetAlarmState = {
  GraniteServiceVersion20100801SetAlarmState: "GraniteServiceVersion20100801.SetAlarmState",
} as const;
export type XAmzTargetSetAlarmState =
  | (typeof XAmzTargetSetAlarmState)[keyof typeof XAmzTargetSetAlarmState]
  | (string & {});

export const xAmzTargetSetAlarmStateSchema: EnumSchema<XAmzTargetSetAlarmState> =
  s.enumOf<XAmzTargetSetAlarmState>(XAmzTargetSetAlarmState);
