import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state value for the alarm. */
export const StateValue = {
  Ok: "OK",
  Alarm: "ALARM",
  InsufficientData: "INSUFFICIENT_DATA",
} as const;
export type StateValue = (typeof StateValue)[keyof typeof StateValue] | (string & {});

export const stateValueSchema: EnumSchema<StateValue> = s.enumOf<StateValue>(StateValue);
