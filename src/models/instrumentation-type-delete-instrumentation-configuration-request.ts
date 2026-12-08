import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Type of instrumentation configuration (BREAKPOINT or PROBE). Required to identify the
 * configuration to delete.
 */
export const InstrumentationTypeDeleteInstrumentationConfigurationRequest = {
  Breakpoint: "BREAKPOINT",
  Probe: "PROBE",
} as const;
export type InstrumentationTypeDeleteInstrumentationConfigurationRequest =
  | (typeof InstrumentationTypeDeleteInstrumentationConfigurationRequest)[keyof typeof InstrumentationTypeDeleteInstrumentationConfigurationRequest]
  | (string & {});

export const instrumentationTypeDeleteInstrumentationConfigurationRequestSchema: EnumSchema<InstrumentationTypeDeleteInstrumentationConfigurationRequest> =
  s.enumOf<InstrumentationTypeDeleteInstrumentationConfigurationRequest>(
    InstrumentationTypeDeleteInstrumentationConfigurationRequest,
  );
