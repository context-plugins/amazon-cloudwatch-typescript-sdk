import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of destination for query results. */
export const DestinationType = {
  S3: "S3",
  LookupTable: "LOOKUP_TABLE",
} as const;
export type DestinationType = (typeof DestinationType)[keyof typeof DestinationType] | (string & {});

export const destinationTypeSchema: EnumSchema<DestinationType> = s.enumOf<DestinationType>(DestinationType);
