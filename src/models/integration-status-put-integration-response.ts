import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the integration that you just created. After you create an integration, it takes a
 * few minutes to complete. During this time, you'll see the status as PROVISIONING.
 */
export const IntegrationStatusPutIntegrationResponse = {
  Provisioning: "PROVISIONING",
  Active: "ACTIVE",
  Failed: "FAILED",
} as const;
export type IntegrationStatusPutIntegrationResponse =
  | (typeof IntegrationStatusPutIntegrationResponse)[keyof typeof IntegrationStatusPutIntegrationResponse]
  | (string & {});

export const integrationStatusPutIntegrationResponseSchema: EnumSchema<IntegrationStatusPutIntegrationResponse> =
  s.enumOf<IntegrationStatusPutIntegrationResponse>(IntegrationStatusPutIntegrationResponse);
