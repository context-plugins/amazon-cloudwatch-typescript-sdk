import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  openSearchIntegrationDetailsSchema,
  type OpenSearchIntegrationDetails,
} from "./open-search-integration-details.js";

/** Exactly one member is set. */
export type IntegrationDetails = {
  openSearchIntegrationDetails?: OpenSearchIntegrationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integrationDetailsSchema: Schema<IntegrationDetails> = s.object<IntegrationDetails>(
  {
    openSearchIntegrationDetails: s.optional(s.lazy(() => openSearchIntegrationDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
