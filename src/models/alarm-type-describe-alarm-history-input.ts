import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AlarmTypeDescribeAlarmHistoryInput = {
  CompositeAlarm: "CompositeAlarm",
  MetricAlarm: "MetricAlarm",
  LogAlarm: "LogAlarm",
} as const;
export type AlarmTypeDescribeAlarmHistoryInput =
  | (typeof AlarmTypeDescribeAlarmHistoryInput)[keyof typeof AlarmTypeDescribeAlarmHistoryInput]
  | (string & {});

export const alarmTypeDescribeAlarmHistoryInputSchema: EnumSchema<AlarmTypeDescribeAlarmHistoryInput> =
  s.enumOf<AlarmTypeDescribeAlarmHistoryInput>(AlarmTypeDescribeAlarmHistoryInput);
