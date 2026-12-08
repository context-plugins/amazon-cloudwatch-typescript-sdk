import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  alarmTypeAmazonCloudWatchAmazonCloudwatchApiApiSchema,
  type AlarmTypeAmazonCloudWatchAmazonCloudwatchApiApi,
} from "./alarm-type-amazon-cloud-watch-amazon-cloudwatch-api-api.js";
import { historyItemTypeSchema, type HistoryItemType } from "./history-item-type.js";

export type AlarmHistoryItem = {
  /** The descriptive name for the alarm. */
  alarmName?: string;
  /**
   * The unique identifier of the alarm contributor associated with this history item, if
   * applicable.
   */
  alarmContributorId?: string;
  /** The type of alarm, either metric alarm or composite alarm. */
  alarmType?: AlarmTypeAmazonCloudWatchAmazonCloudwatchApiApi;
  /** The time stamp for the alarm history item. */
  timestamp?: Date;
  /** The type of alarm history item. */
  historyItemType?: HistoryItemType;
  /** A summary of the alarm history, in text format. */
  historySummary?: string;
  /** Data about the alarm, in JSON format. */
  historyData?: string;
  /**
   * A map of attributes that describe the alarm contributor associated with this history item,
   * providing context about the contributor's characteristics at the time of the event.
   */
  alarmContributorAttributes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alarmHistoryItemSchema: Schema<AlarmHistoryItem> = s.object<AlarmHistoryItem>(
  {
    alarmName: s.optional(s.string()),
    alarmContributorId: s.optional(s.string()),
    alarmType: s.optional(s.lazy(() => alarmTypeAmazonCloudWatchAmazonCloudwatchApiApiSchema)),
    timestamp: s.optional(s.dateTime()),
    historyItemType: s.optional(s.lazy(() => historyItemTypeSchema)),
    historySummary: s.optional(s.string()),
    historyData: s.optional(s.string()),
    alarmContributorAttributes: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      alarmName: "AlarmName",
      alarmContributorId: "AlarmContributorId",
      alarmType: "AlarmType",
      timestamp: "Timestamp",
      historyItemType: "HistoryItemType",
      historySummary: "HistorySummary",
      historyData: "HistoryData",
      alarmContributorAttributes: "AlarmContributorAttributes",
    },
  },
  { additionalProperties: s.json() },
);
