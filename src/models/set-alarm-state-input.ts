import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateValueAmazonCloudWatchAmazonCloudwatchApiApiSchema,
  type StateValueAmazonCloudWatchAmazonCloudwatchApiApi,
} from "./state-value-amazon-cloud-watch-amazon-cloudwatch-api-api.js";

export type SetAlarmStateInput = {
  /** The name of the alarm. */
  alarmName: string;
  /** The value of the state. */
  stateValue: StateValueAmazonCloudWatchAmazonCloudwatchApiApi;
  /** The reason that this alarm is set to this specific state, in text format. */
  stateReason: string;
  /**
   * The reason that this alarm is set to this specific state, in JSON format. For SNS or EC2 alarm
   * actions, this is just informational. But for EC2 Auto Scaling or application Auto Scaling alarm
   * actions, the Auto Scaling policy uses the information in this field to take the correct action.
   */
  stateReasonData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setAlarmStateInputSchema: Schema<SetAlarmStateInput> = s.object<SetAlarmStateInput>(
  {
    alarmName: s.string(),
    stateValue: stateValueAmazonCloudWatchAmazonCloudwatchApiApiSchema,
    stateReason: s.string(),
    stateReasonData: s.optional(s.string()),
    _keysMap: {
      alarmName: "AlarmName",
      stateValue: "StateValue",
      stateReason: "StateReason",
      stateReasonData: "StateReasonData",
    },
  },
  { additionalProperties: s.json() },
);
