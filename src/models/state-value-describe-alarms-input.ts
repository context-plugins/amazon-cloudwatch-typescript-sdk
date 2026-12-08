import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify this parameter to receive information only about alarms that are currently in the state
 * that you specify.
 */
export const StateValueDescribeAlarmsInput = {
  Ok: "OK",
  Alarm: "ALARM",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type StateValueDescribeAlarmsInput =
  | (typeof StateValueDescribeAlarmsInput)[keyof typeof StateValueDescribeAlarmsInput]
  | (string & {});

export const stateValueDescribeAlarmsInputSchema: EnumSchema<StateValueDescribeAlarmsInput> =
  s.enumOf<StateValueDescribeAlarmsInput>(StateValueDescribeAlarmsInput);
