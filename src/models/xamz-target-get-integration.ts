import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetIntegration = {
  Logs20140328GetIntegration: "Logs_20140328.GetIntegration",
} as const;
export type XAmzTargetGetIntegration =
  | (typeof XAmzTargetGetIntegration)[keyof typeof XAmzTargetGetIntegration]
  | (string & {});

export const xAmzTargetGetIntegrationSchema: EnumSchema<XAmzTargetGetIntegration> =
  s.enumOf<XAmzTargetGetIntegration>(XAmzTargetGetIntegration);
