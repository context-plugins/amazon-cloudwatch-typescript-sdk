import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the logs that are sent to this delivery destination. */
export const OutputFormat = {
  Json: "json",
  Plain: "plain",
  W3C: "w3c",
  Raw: "raw",
  Parquet: "parquet",
} as const;
export type OutputFormat = (typeof OutputFormat)[keyof typeof OutputFormat] | (string & {});

export const outputFormatSchema: EnumSchema<OutputFormat> = s.enumOf<OutputFormat>(OutputFormat);
