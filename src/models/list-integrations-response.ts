import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { integrationSummarySchema, type IntegrationSummary } from "./integration-summary.js";

export type ListIntegrationsResponse = {
  /**
   * An array, where each object in the array contains information about one CloudWatch Logs
   * integration in this account.
   */
  integrationSummaries?: IntegrationSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIntegrationsResponseSchema: Schema<ListIntegrationsResponse> =
  s.object<ListIntegrationsResponse>(
    {
      integrationSummaries: s.optional(s.array(s.lazy(() => integrationSummarySchema))),
    },
    { additionalProperties: s.json() },
  );
