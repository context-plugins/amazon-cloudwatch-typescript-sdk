import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alarmHistoryItemSchema, type AlarmHistoryItem } from "./alarm-history-item.js";

export type DescribeAlarmHistoryOutput = {
  /** The alarm histories, in JSON format. */
  alarmHistoryItems?: AlarmHistoryItem[];
  /** The token that marks the start of the next batch of returned results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAlarmHistoryOutputSchema: Schema<DescribeAlarmHistoryOutput> =
  s.object<DescribeAlarmHistoryOutput>(
    {
      alarmHistoryItems: s.optional(s.array(s.lazy(() => alarmHistoryItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        alarmHistoryItems: "AlarmHistoryItems",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
