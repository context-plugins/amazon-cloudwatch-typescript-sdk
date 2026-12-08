import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of this integration. */
export const IntegrationStatus = {
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Failed: "FAILED",
} as const;
export type IntegrationStatus = (typeof IntegrationStatus)[keyof typeof IntegrationStatus] | (string & {});

export const integrationStatusSchema: EnumSchema<IntegrationStatus> =
  s.enumOf<IntegrationStatus>(IntegrationStatus);
