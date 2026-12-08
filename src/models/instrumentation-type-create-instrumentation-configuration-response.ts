import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of instrumentation that was created, echoed from the request. */
export const InstrumentationTypeCreateInstrumentationConfigurationResponse = {
  Breakpoint: "BREAKPOINT",
  Probe: "PROBE",
} as const;
export type InstrumentationTypeCreateInstrumentationConfigurationResponse =
  | (typeof InstrumentationTypeCreateInstrumentationConfigurationResponse)[keyof typeof InstrumentationTypeCreateInstrumentationConfigurationResponse]
  | (string & {});

export const instrumentationTypeCreateInstrumentationConfigurationResponseSchema: EnumSchema<InstrumentationTypeCreateInstrumentationConfigurationResponse> =
  s.enumOf<InstrumentationTypeCreateInstrumentationConfigurationResponse>(
    InstrumentationTypeCreateInstrumentationConfigurationResponse,
  );
