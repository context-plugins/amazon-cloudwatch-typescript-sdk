import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AlarmType = {
  CompositeAlarm: "CompositeAlarm",
  MetricAlarm: "MetricAlarm",
  LogAlarm: "LogAlarm",
} as const;
export type AlarmType = (typeof AlarmType)[keyof typeof AlarmType] | (string & {});

export const alarmTypeSchema: EnumSchema<AlarmType> = s.enumOf<AlarmType>(AlarmType);
