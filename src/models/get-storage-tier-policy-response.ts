import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { storageTierSchema, type StorageTier } from "./storage-tier.js";

export type GetStorageTierPolicyResponse = {
  /** The current storage tier for the account. */
  storageTier?: StorageTier;
  /**
   * The time when the storage tier policy was last updated, expressed as the number of milliseconds
   * after January 1, 1970 00:00:00 UTC.
   */
  lastUpdatedTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStorageTierPolicyResponseSchema: Schema<GetStorageTierPolicyResponse> =
  s.object<GetStorageTierPolicyResponse>(
    {
      storageTier: s.optional(s.lazy(() => storageTierSchema)),
      lastUpdatedTime: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
