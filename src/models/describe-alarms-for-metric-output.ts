import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricAlarmSchema, type MetricAlarm } from "./metric-alarm.js";

export type DescribeAlarmsForMetricOutput = {
  /** The information for each alarm with the specified metric. */
  metricAlarms?: MetricAlarm[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAlarmsForMetricOutputSchema: Schema<DescribeAlarmsForMetricOutput> =
  s.object<DescribeAlarmsForMetricOutput>(
    {
      metricAlarms: s.optional(s.array(s.lazy(() => metricAlarmSchema))),
      _keysMap: {
        metricAlarms: "MetricAlarms",
      },
    },
    { additionalProperties: s.json() },
  );
