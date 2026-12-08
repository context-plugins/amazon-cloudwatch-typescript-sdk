import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The value of the state. */
export const StateValueAmazonCloudWatchAmazonCloudwatchApiApi = {
  Ok: "OK",
  Alarm: "ALARM",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type StateValueAmazonCloudWatchAmazonCloudwatchApiApi =
  | (typeof StateValueAmazonCloudWatchAmazonCloudwatchApiApi)[keyof typeof StateValueAmazonCloudWatchAmazonCloudwatchApiApi]
  | (string & {});

export const stateValueAmazonCloudWatchAmazonCloudwatchApiApiSchema: EnumSchema<StateValueAmazonCloudWatchAmazonCloudwatchApiApi> =
  s.enumOf<StateValueAmazonCloudWatchAmazonCloudwatchApiApi>(
    StateValueAmazonCloudWatchAmazonCloudwatchApiApi,
  );
