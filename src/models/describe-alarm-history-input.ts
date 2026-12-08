import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  alarmTypeDescribeAlarmHistoryInputSchema,
  type AlarmTypeDescribeAlarmHistoryInput,
} from "./alarm-type-describe-alarm-history-input.js";
import {
  historyItemTypeDescribeAlarmHistoryInputSchema,
  type HistoryItemTypeDescribeAlarmHistoryInput,
} from "./history-item-type-describe-alarm-history-input.js";
import { scanBySchema, type ScanBy } from "./scan-by.js";

export type DescribeAlarmHistoryInput = {
  /** The name of the alarm. */
  alarmName?: string;
  /** The unique identifier of a specific alarm contributor to filter the alarm history results. */
  alarmContributorId?: string;
  /**
   * Use this parameter to specify whether you want the operation to return metric alarms, composite
   * alarms, or log alarms. If you omit this parameter, only metric alarms are returned.
   */
  alarmTypes?: AlarmTypeDescribeAlarmHistoryInput[];
  /** The type of alarm histories to retrieve. */
  historyItemType?: HistoryItemTypeDescribeAlarmHistoryInput;
  /** The starting date to retrieve alarm history. */
  startDate?: Date;
  /** The ending date to retrieve alarm history. */
  endDate?: Date;
  /** The maximum number of alarm history records to retrieve. */
  maxRecords?: number;
  /** The token returned by a previous call to indicate that there is more data available. */
  nextToken?: string;
  /**
   * Specified whether to return the newest or oldest alarm history first. Specify
   * TimestampDescending to have the newest event history returned first, and specify
   * TimestampAscending to have the oldest history returned first.
   */
  scanBy?: ScanBy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAlarmHistoryInputSchema: Schema<DescribeAlarmHistoryInput> =
  s.object<DescribeAlarmHistoryInput>(
    {
      alarmName: s.optional(s.string()),
      alarmContributorId: s.optional(s.string()),
      alarmTypes: s.optional(s.array(s.lazy(() => alarmTypeDescribeAlarmHistoryInputSchema))),
      historyItemType: s.optional(s.lazy(() => historyItemTypeDescribeAlarmHistoryInputSchema)),
      startDate: s.optional(s.dateTime()),
      endDate: s.optional(s.dateTime()),
      maxRecords: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      scanBy: s.optional(s.lazy(() => scanBySchema)),
      _keysMap: {
        alarmName: "AlarmName",
        alarmContributorId: "AlarmContributorId",
        alarmTypes: "AlarmTypes",
        historyItemType: "HistoryItemType",
        startDate: "StartDate",
        endDate: "EndDate",
        maxRecords: "MaxRecords",
        nextToken: "NextToken",
        scanBy: "ScanBy",
      },
    },
    { additionalProperties: s.json() },
  );
