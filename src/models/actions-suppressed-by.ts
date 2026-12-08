import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When the value is ALARM, it means that the actions are suppressed because the suppressor alarm is
 * in ALARM When the value is WaitPeriod, it means that the actions are suppressed because the
 * composite alarm is waiting for the suppressor alarm to go into into the ALARM state. The maximum
 * waiting time is as specified in ActionsSuppressorWaitPeriod. After this time, the composite alarm
 * performs its actions. When the value is ExtensionPeriod, it means that the actions are suppressed
 * because the composite alarm is waiting after the suppressor alarm went out of the ALARM state.
 * The maximum waiting ti
 */
export const ActionsSuppressedBy = {
  WaitPeriod: "WaitPeriod",
  ExtensionPeriod: "ExtensionPeriod",
  Alarm: "Alarm",
} as const;
export type ActionsSuppressedBy =
  | (typeof ActionsSuppressedBy)[keyof typeof ActionsSuppressedBy]
  | (string & {});

export const actionsSuppressedBySchema: EnumSchema<ActionsSuppressedBy> =
  s.enumOf<ActionsSuppressedBy>(ActionsSuppressedBy);
