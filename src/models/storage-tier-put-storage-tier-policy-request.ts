import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The storage tier to set for the account. Use INTELLIGENT_TIERING to automatically optimize
 * storage costs by moving log data to the appropriate tier based on access frequency.
 */
export const StorageTierPutStorageTierPolicyRequest = {
  Standard: "STANDARD",
  IntelligentTiering: "INTELLIGENT_TIERING",
} as const;
export type StorageTierPutStorageTierPolicyRequest =
  | (typeof StorageTierPutStorageTierPolicyRequest)[keyof typeof StorageTierPutStorageTierPolicyRequest]
  | (string & {});

export const storageTierPutStorageTierPolicyRequestSchema: EnumSchema<StorageTierPutStorageTierPolicyRequest> =
  s.enumOf<StorageTierPutStorageTierPolicyRequest>(StorageTierPutStorageTierPolicyRequest);
