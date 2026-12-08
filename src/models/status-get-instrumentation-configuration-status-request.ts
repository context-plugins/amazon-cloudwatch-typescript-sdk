import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The single status to query for. If omitted, only ACTIVE status events are returned. */
export const StatusGetInstrumentationConfigurationStatusRequest = {
  Ready: "READY",
  Error: "ERROR",
  Active: "ACTIVE",
  Disabled: "DISABLED",
} as const;
export type StatusGetInstrumentationConfigurationStatusRequest =
  | (typeof StatusGetInstrumentationConfigurationStatusRequest)[keyof typeof StatusGetInstrumentationConfigurationStatusRequest]
  | (string & {});

export const statusGetInstrumentationConfigurationStatusRequestSchema: EnumSchema<StatusGetInstrumentationConfigurationStatusRequest> =
  s.enumOf<StatusGetInstrumentationConfigurationStatusRequest>(
    StatusGetInstrumentationConfigurationStatusRequest,
  );
