import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to also delete the Lambda functions and layers used by this canary when the
 * canary is deleted. If you omit this parameter, the default of AUTOMATIC is used, which means that
 * the Lambda functions and layers will be deleted when the canary is deleted. If the value of this
 * parameter is OFF, then the value of the DeleteLambda parameter of the DeleteCanary operation
 * determines whether the Lambda functions and layers will be deleted.
 */
export const ProvisionedResourceCleanupCanaryDryRunStartRequest = {
  Automatic: "AUTOMATIC",
  Off: "OFF",
} as const;
export type ProvisionedResourceCleanupCanaryDryRunStartRequest =
  | (typeof ProvisionedResourceCleanupCanaryDryRunStartRequest)[keyof typeof ProvisionedResourceCleanupCanaryDryRunStartRequest]
  | (string & {});

export const provisionedResourceCleanupCanaryDryRunStartRequestSchema: EnumSchema<ProvisionedResourceCleanupCanaryDryRunStartRequest> =
  s.enumOf<ProvisionedResourceCleanupCanaryDryRunStartRequest>(
    ProvisionedResourceCleanupCanaryDryRunStartRequest,
  );
