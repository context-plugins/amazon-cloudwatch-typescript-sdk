import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Displays whether this log group has a protection policy, or whether it had one in the past. For
 * more information, see PutDataProtectionPolicy.
 */
export const DataProtectionStatus = {
  Activated: "ACTIVATED",
  Deleted: "DELETED",
  Archived: "ARCHIVED",
  Disabled: "DISABLED",
} as const;
export type DataProtectionStatus =
  | (typeof DataProtectionStatus)[keyof typeof DataProtectionStatus]
  | (string & {});

export const dataProtectionStatusSchema: EnumSchema<DataProtectionStatus> =
  s.enumOf<DataProtectionStatus>(DataProtectionStatus);
