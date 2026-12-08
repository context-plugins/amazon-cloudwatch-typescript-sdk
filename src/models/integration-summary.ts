import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { integrationStatusSchema, type IntegrationStatus } from "./integration-status.js";
import { integrationTypeSchema, type IntegrationType } from "./integration-type.js";

export type IntegrationSummary = {
  /** The name of this integration. */
  integrationName?: string;
  /** The type of integration. Integrations with OpenSearch Service have the type OPENSEARCH. */
  integrationType?: IntegrationType;
  /** The current status of this integration. */
  integrationStatus?: IntegrationStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integrationSummarySchema: Schema<IntegrationSummary> = s.object<IntegrationSummary>(
  {
    integrationName: s.optional(s.string()),
    integrationType: s.optional(s.lazy(() => integrationTypeSchema)),
    integrationStatus: s.optional(s.lazy(() => integrationStatusSchema)),
  },
  { additionalProperties: s.json() },
);
