import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAssociateKmsKey = {
  Logs20140328AssociateKmsKey: "Logs_20140328.AssociateKmsKey",
} as const;
export type XAmzTargetAssociateKmsKey =
  | (typeof XAmzTargetAssociateKmsKey)[keyof typeof XAmzTargetAssociateKmsKey]
  | (string & {});

export const xAmzTargetAssociateKmsKeySchema: EnumSchema<XAmzTargetAssociateKmsKey> =
  s.enumOf<XAmzTargetAssociateKmsKey>(XAmzTargetAssociateKmsKey);
