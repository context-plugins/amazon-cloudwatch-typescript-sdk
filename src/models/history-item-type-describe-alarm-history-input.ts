import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of alarm histories to retrieve. */
export const HistoryItemTypeDescribeAlarmHistoryInput = {
  ConfigurationUpdate: "ConfigurationUpdate",
  StateUpdate: "StateUpdate",
  Action: "Action",
  AlarmContributorStateUpdate: "AlarmContributorStateUpdate",
  AlarmContributorAction: "AlarmContributorAction",
} as const;
export type HistoryItemTypeDescribeAlarmHistoryInput =
  | (typeof HistoryItemTypeDescribeAlarmHistoryInput)[keyof typeof HistoryItemTypeDescribeAlarmHistoryInput]
  | (string & {});

export const historyItemTypeDescribeAlarmHistoryInputSchema: EnumSchema<HistoryItemTypeDescribeAlarmHistoryInput> =
  s.enumOf<HistoryItemTypeDescribeAlarmHistoryInput>(HistoryItemTypeDescribeAlarmHistoryInput);
