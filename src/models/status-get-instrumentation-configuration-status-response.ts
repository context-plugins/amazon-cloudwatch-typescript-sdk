import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status that was queried. If not specified in the request, this is ACTIVE. */
export const StatusGetInstrumentationConfigurationStatusResponse = {
  Ready: "READY",
  Error: "ERROR",
  Active: "ACTIVE",
  Disabled: "DISABLED",
} as const;
export type StatusGetInstrumentationConfigurationStatusResponse =
  | (typeof StatusGetInstrumentationConfigurationStatusResponse)[keyof typeof StatusGetInstrumentationConfigurationStatusResponse]
  | (string & {});

export const statusGetInstrumentationConfigurationStatusResponseSchema: EnumSchema<StatusGetInstrumentationConfigurationStatusResponse> =
  s.enumOf<StatusGetInstrumentationConfigurationStatusResponse>(
    StatusGetInstrumentationConfigurationStatusResponse,
  );
