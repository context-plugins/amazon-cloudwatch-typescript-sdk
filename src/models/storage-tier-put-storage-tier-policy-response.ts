import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The storage tier for the account. */
export const StorageTierPutStorageTierPolicyResponse = {
  Standard: "STANDARD",
  IntelligentTiering: "INTELLIGENT_TIERING",
} as const;
export type StorageTierPutStorageTierPolicyResponse =
  | (typeof StorageTierPutStorageTierPolicyResponse)[keyof typeof StorageTierPutStorageTierPolicyResponse]
  | (string & {});

export const storageTierPutStorageTierPolicyResponseSchema: EnumSchema<StorageTierPutStorageTierPolicyResponse> =
  s.enumOf<StorageTierPutStorageTierPolicyResponse>(StorageTierPutStorageTierPolicyResponse);
