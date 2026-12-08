import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** To limit the results to integrations with a certain status, specify that status here. */
export const IntegrationStatusListIntegrationsRequest = {
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Failed: "FAILED",
} as const;
export type IntegrationStatusListIntegrationsRequest =
  | (typeof IntegrationStatusListIntegrationsRequest)[keyof typeof IntegrationStatusListIntegrationsRequest]
  | (string & {});

export const integrationStatusListIntegrationsRequestSchema: EnumSchema<IntegrationStatusListIntegrationsRequest> =
  s.enumOf<IntegrationStatusListIntegrationsRequest>(IntegrationStatusListIntegrationsRequest);
