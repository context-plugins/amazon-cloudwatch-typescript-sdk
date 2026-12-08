import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Type of instrumentation configuration (BREAKPOINT or PROBE). Required to determine which backing
 * store to query.
 */
export const InstrumentationTypeListInstrumentationConfigurationsRequest = {
  Breakpoint: "BREAKPOINT",
  Probe: "PROBE",
} as const;
export type InstrumentationTypeListInstrumentationConfigurationsRequest =
  | (typeof InstrumentationTypeListInstrumentationConfigurationsRequest)[keyof typeof InstrumentationTypeListInstrumentationConfigurationsRequest]
  | (string & {});

export const instrumentationTypeListInstrumentationConfigurationsRequestSchema: EnumSchema<InstrumentationTypeListInstrumentationConfigurationsRequest> =
  s.enumOf<InstrumentationTypeListInstrumentationConfigurationsRequest>(
    InstrumentationTypeListInstrumentationConfigurationsRequest,
  );
