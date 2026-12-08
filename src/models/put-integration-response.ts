import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  integrationStatusPutIntegrationResponseSchema,
  type IntegrationStatusPutIntegrationResponse,
} from "./integration-status-put-integration-response.js";

export type PutIntegrationResponse = {
  /** The name of the integration that you just created. */
  integrationName?: string;
  /**
   * The status of the integration that you just created. After you create an integration, it takes
   * a few minutes to complete. During this time, you'll see the status as PROVISIONING.
   */
  integrationStatus?: IntegrationStatusPutIntegrationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putIntegrationResponseSchema: Schema<PutIntegrationResponse> = s.object<PutIntegrationResponse>(
  {
    integrationName: s.optional(s.string()),
    integrationStatus: s.optional(s.lazy(() => integrationStatusPutIntegrationResponseSchema)),
  },
  { additionalProperties: s.json() },
);
