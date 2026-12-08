import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Type of instrumentation configuration (BREAKPOINT or PROBE). Required to identify the
 * configuration to retrieve.
 */
export const InstrumentationTypeVariantDgqviu = {
  Breakpoint: "BREAKPOINT",
  Probe: "PROBE",
} as const;
export type InstrumentationTypeVariantDgqviu =
  | (typeof InstrumentationTypeVariantDgqviu)[keyof typeof InstrumentationTypeVariantDgqviu]
  | (string & {});

export const instrumentationTypeVariantDgqviuSchema: EnumSchema<InstrumentationTypeVariantDgqviu> =
  s.enumOf<InstrumentationTypeVariantDgqviu>(InstrumentationTypeVariantDgqviu);
