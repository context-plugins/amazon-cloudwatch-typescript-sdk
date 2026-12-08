import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { integrationDetailsSchema, type IntegrationDetails } from "./integration-details.js";
import { integrationStatusSchema, type IntegrationStatus } from "./integration-status.js";
import { integrationTypeSchema, type IntegrationType } from "./integration-type.js";

export type GetIntegrationResponse = {
  /** The name of the integration. */
  integrationName?: string;
  /** The type of integration. Integrations with OpenSearch Service have the type OPENSEARCH. */
  integrationType?: IntegrationType;
  /** The current status of this integration. */
  integrationStatus?: IntegrationStatus;
  /** Exactly one member is set. */
  integrationDetails?: IntegrationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIntegrationResponseSchema: Schema<GetIntegrationResponse> = s.object<GetIntegrationResponse>(
  {
    integrationName: s.optional(s.string()),
    integrationType: s.optional(s.lazy(() => integrationTypeSchema)),
    integrationStatus: s.optional(s.lazy(() => integrationStatusSchema)),
    integrationDetails: s.optional(s.lazy(() => integrationDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
