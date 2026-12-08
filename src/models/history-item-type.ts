import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of alarm history item. */
export const HistoryItemType = {
  ConfigurationUpdate: "ConfigurationUpdate",
  StateUpdate: "StateUpdate",
  Action: "Action",
  AlarmContributorStateUpdate: "AlarmContributorStateUpdate",
  AlarmContributorAction: "AlarmContributorAction",
} as const;
export type HistoryItemType = (typeof HistoryItemType)[keyof typeof HistoryItemType] | (string & {});

export const historyItemTypeSchema: EnumSchema<HistoryItemType> = s.enumOf<HistoryItemType>(HistoryItemType);
