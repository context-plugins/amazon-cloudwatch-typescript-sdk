import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateKmsKey = {
  Logs20140328DisassociateKmsKey: "Logs_20140328.DisassociateKmsKey",
} as const;
export type XAmzTargetDisassociateKmsKey =
  | (typeof XAmzTargetDisassociateKmsKey)[keyof typeof XAmzTargetDisassociateKmsKey]
  | (string & {});

export const xAmzTargetDisassociateKmsKeySchema: EnumSchema<XAmzTargetDisassociateKmsKey> =
  s.enumOf<XAmzTargetDisassociateKmsKey>(XAmzTargetDisassociateKmsKey);
