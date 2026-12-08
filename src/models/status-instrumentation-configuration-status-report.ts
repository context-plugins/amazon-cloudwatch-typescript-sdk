import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the instrumentation configuration: READY, ERROR, ACTIVE, or DISABLED. */
export const StatusInstrumentationConfigurationStatusReport = {
  Ready: "READY",
  Error: "ERROR",
  Active: "ACTIVE",
  Disabled: "DISABLED",
} as const;
export type StatusInstrumentationConfigurationStatusReport =
  | (typeof StatusInstrumentationConfigurationStatusReport)[keyof typeof StatusInstrumentationConfigurationStatusReport]
  | (string & {});

export const statusInstrumentationConfigurationStatusReportSchema: EnumSchema<StatusInstrumentationConfigurationStatusReport> =
  s.enumOf<StatusInstrumentationConfigurationStatusReport>(StatusInstrumentationConfigurationStatusReport);
