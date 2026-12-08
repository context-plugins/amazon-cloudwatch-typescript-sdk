import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSourcesForS3TableIntegration = {
  Logs20140328ListSourcesForS3TableIntegration: "Logs_20140328.ListSourcesForS3TableIntegration",
} as const;
export type XAmzTargetListSourcesForS3TableIntegration =
  | (typeof XAmzTargetListSourcesForS3TableIntegration)[keyof typeof XAmzTargetListSourcesForS3TableIntegration]
  | (string & {});

export const xAmzTargetListSourcesForS3TableIntegrationSchema: EnumSchema<XAmzTargetListSourcesForS3TableIntegration> =
  s.enumOf<XAmzTargetListSourcesForS3TableIntegration>(XAmzTargetListSourcesForS3TableIntegration);
