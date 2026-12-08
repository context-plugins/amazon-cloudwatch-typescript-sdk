import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAlarmContributorsInput = {
  /** The name of the alarm for which to retrieve contributor information. */
  alarmName: string;
  /** The token returned by a previous call to indicate that there is more data available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAlarmContributorsInputSchema: Schema<DescribeAlarmContributorsInput> =
  s.object<DescribeAlarmContributorsInput>(
    {
      alarmName: s.string(),
      nextToken: s.optional(s.string()),
      _keysMap: {
        alarmName: "AlarmName",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
