import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of instrumentation for this configuration. */
export const InstrumentationTypeVariantFhrqtp = {
  Breakpoint: "BREAKPOINT",
  Probe: "PROBE",
} as const;
export type InstrumentationTypeVariantFhrqtp =
  | (typeof InstrumentationTypeVariantFhrqtp)[keyof typeof InstrumentationTypeVariantFhrqtp]
  | (string & {});

export const instrumentationTypeVariantFhrqtpSchema: EnumSchema<InstrumentationTypeVariantFhrqtp> =
  s.enumOf<InstrumentationTypeVariantFhrqtp>(InstrumentationTypeVariantFhrqtp);
