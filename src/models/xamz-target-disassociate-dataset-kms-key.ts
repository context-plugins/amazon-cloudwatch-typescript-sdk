import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateDatasetKmsKey = {
  GraniteServiceVersion20100801DisassociateDatasetKmsKey:
    "GraniteServiceVersion20100801.DisassociateDatasetKmsKey",
} as const;
export type XAmzTargetDisassociateDatasetKmsKey =
  | (typeof XAmzTargetDisassociateDatasetKmsKey)[keyof typeof XAmzTargetDisassociateDatasetKmsKey]
  | (string & {});

export const xAmzTargetDisassociateDatasetKmsKeySchema: EnumSchema<XAmzTargetDisassociateDatasetKmsKey> =
  s.enumOf<XAmzTargetDisassociateDatasetKmsKey>(XAmzTargetDisassociateDatasetKmsKey);
