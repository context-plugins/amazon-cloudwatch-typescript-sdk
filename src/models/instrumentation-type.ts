import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Instrumentation type: BREAKPOINT or PROBE. */
export const InstrumentationType = {
  Breakpoint: "BREAKPOINT",
  Probe: "PROBE",
} as const;
export type InstrumentationType =
  | (typeof InstrumentationType)[keyof typeof InstrumentationType]
  | (string & {});

export const instrumentationTypeSchema: EnumSchema<InstrumentationType> =
  s.enumOf<InstrumentationType>(InstrumentationType);
