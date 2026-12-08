import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  integrationStatusListIntegrationsRequestSchema,
  type IntegrationStatusListIntegrationsRequest,
} from "./integration-status-list-integrations-request.js";
import {
  integrationTypeListIntegrationsRequestSchema,
  type IntegrationTypeListIntegrationsRequest,
} from "./integration-type-list-integrations-request.js";

export type ListIntegrationsRequest = {
  /**
   * To limit the results to integrations that start with a certain name prefix, specify that name
   * prefix here.
   */
  integrationNamePrefix?: string;
  /** To limit the results to integrations of a certain type, specify that type here. */
  integrationType?: IntegrationTypeListIntegrationsRequest;
  /** To limit the results to integrations with a certain status, specify that status here. */
  integrationStatus?: IntegrationStatusListIntegrationsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIntegrationsRequestSchema: Schema<ListIntegrationsRequest> =
  s.object<ListIntegrationsRequest>(
    {
      integrationNamePrefix: s.optional(s.string()),
      integrationType: s.optional(s.lazy(() => integrationTypeListIntegrationsRequestSchema)),
      integrationStatus: s.optional(s.lazy(() => integrationStatusListIntegrationsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
