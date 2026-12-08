import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { compositeAlarmSchema, type CompositeAlarm } from "./composite-alarm.js";
import { logAlarmSchema, type LogAlarm } from "./log-alarm.js";
import { metricAlarmSchema, type MetricAlarm } from "./metric-alarm.js";

export type DescribeAlarmsOutput = {
  /** The information about any composite alarms returned by the operation. */
  compositeAlarms?: CompositeAlarm[];
  /** The information about any metric alarms returned by the operation. */
  metricAlarms?: MetricAlarm[];
  /** The information about any log alarms returned by the operation. */
  logAlarms?: LogAlarm[];
  /** The token that marks the start of the next batch of returned results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAlarmsOutputSchema: Schema<DescribeAlarmsOutput> = s.object<DescribeAlarmsOutput>(
  {
    compositeAlarms: s.optional(s.array(s.lazy(() => compositeAlarmSchema))),
    metricAlarms: s.optional(s.array(s.lazy(() => metricAlarmSchema))),
    logAlarms: s.optional(s.array(s.lazy(() => logAlarmSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      compositeAlarms: "CompositeAlarms",
      metricAlarms: "MetricAlarms",
      logAlarms: "LogAlarms",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
