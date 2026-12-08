import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of instrumentation: BREAKPOINT (temporary) or PROBE (permanent) */
export const InstrumentationTypeCreateInstrumentationConfigurationRequest = {
  Breakpoint: "BREAKPOINT",
  Probe: "PROBE",
} as const;
export type InstrumentationTypeCreateInstrumentationConfigurationRequest =
  | (typeof InstrumentationTypeCreateInstrumentationConfigurationRequest)[keyof typeof InstrumentationTypeCreateInstrumentationConfigurationRequest]
  | (string & {});

export const instrumentationTypeCreateInstrumentationConfigurationRequestSchema: EnumSchema<InstrumentationTypeCreateInstrumentationConfigurationRequest> =
  s.enumOf<InstrumentationTypeCreateInstrumentationConfigurationRequest>(
    InstrumentationTypeCreateInstrumentationConfigurationRequest,
  );
