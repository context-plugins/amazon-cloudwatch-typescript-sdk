import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AllowedOutputFormat = {
  Json: "json",
  Plain: "plain",
  W3C: "w3c",
  Raw: "raw",
  Parquet: "parquet",
} as const;
export type AllowedOutputFormat =
  | (typeof AllowedOutputFormat)[keyof typeof AllowedOutputFormat]
  | (string & {});

export const allowedOutputFormatSchema: EnumSchema<AllowedOutputFormat> =
  s.enumOf<AllowedOutputFormat>(AllowedOutputFormat);
