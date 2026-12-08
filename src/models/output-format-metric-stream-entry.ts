import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The output format of this metric stream. Valid values are json, opentelemetry1.0, and
 * opentelemetry0.7.
 */
export const OutputFormatMetricStreamEntry = {
  Json: "json",
  Opentelemetry07: "opentelemetry0.7",
  Opentelemetry10: "opentelemetry1.0",
} as const;
export type OutputFormatMetricStreamEntry =
  | (typeof OutputFormatMetricStreamEntry)[keyof typeof OutputFormatMetricStreamEntry]
  | (string & {});

export const outputFormatMetricStreamEntrySchema: EnumSchema<OutputFormatMetricStreamEntry> =
  s.enumOf<OutputFormatMetricStreamEntry>(OutputFormatMetricStreamEntry);
