import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify which version of the OCSF schema to use for the transformed log events. */
export const OcsfVersion = {
  V11: "V1.1",
  V15: "V1.5",
} as const;
export type OcsfVersion = (typeof OcsfVersion)[keyof typeof OcsfVersion] | (string & {});

export const ocsfVersionSchema: EnumSchema<OcsfVersion> = s.enumOf<OcsfVersion>(OcsfVersion);
