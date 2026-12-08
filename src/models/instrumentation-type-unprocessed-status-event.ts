import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of instrumentation configuration for the unprocessed status event. */
export const InstrumentationTypeUnprocessedStatusEvent = {
  Breakpoint: "BREAKPOINT",
  Probe: "PROBE",
} as const;
export type InstrumentationTypeUnprocessedStatusEvent =
  | (typeof InstrumentationTypeUnprocessedStatusEvent)[keyof typeof InstrumentationTypeUnprocessedStatusEvent]
  | (string & {});

export const instrumentationTypeUnprocessedStatusEventSchema: EnumSchema<InstrumentationTypeUnprocessedStatusEvent> =
  s.enumOf<InstrumentationTypeUnprocessedStatusEvent>(InstrumentationTypeUnprocessedStatusEvent);
