import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** To limit the results to integrations of a certain type, specify that type here. */
export const IntegrationTypeListIntegrationsRequest = {
  Opensearch: "OPENSEARCH",
} as const;
export type IntegrationTypeListIntegrationsRequest =
  | (typeof IntegrationTypeListIntegrationsRequest)[keyof typeof IntegrationTypeListIntegrationsRequest]
  | (string & {});

export const integrationTypeListIntegrationsRequestSchema: EnumSchema<IntegrationTypeListIntegrationsRequest> =
  s.enumOf<IntegrationTypeListIntegrationsRequest>(IntegrationTypeListIntegrationsRequest);
