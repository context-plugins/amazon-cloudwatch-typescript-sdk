import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetIntegrationRequest = {
  /**
   * The name of the integration that you want to find information about. To find the name of your
   * integration, use ListIntegrations
   */
  integrationName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIntegrationRequestSchema: Schema<GetIntegrationRequest> = s.object<GetIntegrationRequest>(
  {
    integrationName: s.string(),
  },
  { additionalProperties: s.json() },
);
