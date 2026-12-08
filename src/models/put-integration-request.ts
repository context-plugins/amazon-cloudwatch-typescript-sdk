import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceConfigSchema, type ResourceConfig } from "./resource-config.js";

export type PutIntegrationRequest = {
  /** A name for the integration. */
  integrationName: string;
  /** Exactly one member is set. */
  resourceConfig: ResourceConfig;
  /**
   * The type of integration. Currently, the only supported type is OPENSEARCH.
   *
   * @default "OPENSEARCH"
   */
  integrationType?: "OPENSEARCH";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putIntegrationRequestSchema: Schema<PutIntegrationRequest> = s.object<PutIntegrationRequest>(
  {
    integrationName: s.string(),
    resourceConfig: resourceConfigSchema,
    integrationType: s.defaulted(s.literal("OPENSEARCH"), "OPENSEARCH"),
  },
  { additionalProperties: s.json() },
);
