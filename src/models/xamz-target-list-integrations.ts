import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListIntegrations = {
  Logs20140328ListIntegrations: "Logs_20140328.ListIntegrations",
} as const;
export type XAmzTargetListIntegrations =
  | (typeof XAmzTargetListIntegrations)[keyof typeof XAmzTargetListIntegrations]
  | (string & {});

export const xAmzTargetListIntegrationsSchema: EnumSchema<XAmzTargetListIntegrations> =
  s.enumOf<XAmzTargetListIntegrations>(XAmzTargetListIntegrations);
