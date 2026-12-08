import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alarmContributorSchema, type AlarmContributor } from "./alarm-contributor.js";

export type DescribeAlarmContributorsOutput = {
  /**
   * A list of alarm contributors that provide details about the individual time series contributing
   * to the alarm's state.
   */
  alarmContributors: AlarmContributor[];
  /** The token that marks the start of the next batch of returned results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAlarmContributorsOutputSchema: Schema<DescribeAlarmContributorsOutput> =
  s.object<DescribeAlarmContributorsOutput>(
    {
      alarmContributors: s.array(s.lazy(() => alarmContributorSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        alarmContributors: "AlarmContributors",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
