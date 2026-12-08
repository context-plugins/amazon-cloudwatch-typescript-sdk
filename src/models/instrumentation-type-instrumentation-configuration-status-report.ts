import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of instrumentation configuration being reported. */
export const InstrumentationTypeInstrumentationConfigurationStatusReport = {
  Breakpoint: "BREAKPOINT",
  Probe: "PROBE",
} as const;
export type InstrumentationTypeInstrumentationConfigurationStatusReport =
  | (typeof InstrumentationTypeInstrumentationConfigurationStatusReport)[keyof typeof InstrumentationTypeInstrumentationConfigurationStatusReport]
  | (string & {});

export const instrumentationTypeInstrumentationConfigurationStatusReportSchema: EnumSchema<InstrumentationTypeInstrumentationConfigurationStatusReport> =
  s.enumOf<InstrumentationTypeInstrumentationConfigurationStatusReport>(
    InstrumentationTypeInstrumentationConfigurationStatusReport,
  );
