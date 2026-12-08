import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutIntegration = {
  Logs20140328PutIntegration: "Logs_20140328.PutIntegration",
} as const;
export type XAmzTargetPutIntegration =
  | (typeof XAmzTargetPutIntegration)[keyof typeof XAmzTargetPutIntegration]
  | (string & {});

export const xAmzTargetPutIntegrationSchema: EnumSchema<XAmzTargetPutIntegration> =
  s.enumOf<XAmzTargetPutIntegration>(XAmzTargetPutIntegration);
