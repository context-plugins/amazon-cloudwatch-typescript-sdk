import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  storageTierPutStorageTierPolicyResponseSchema,
  type StorageTierPutStorageTierPolicyResponse,
} from "./storage-tier-put-storage-tier-policy-response.js";

export type PutStorageTierPolicyResponse = {
  /** The storage tier for the account. */
  storageTier?: StorageTierPutStorageTierPolicyResponse;
  /**
   * The time when the storage tier policy was last updated, expressed as the number of milliseconds
   * after January 1, 1970 00:00:00 UTC.
   */
  lastUpdatedTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putStorageTierPolicyResponseSchema: Schema<PutStorageTierPolicyResponse> =
  s.object<PutStorageTierPolicyResponse>(
    {
      storageTier: s.optional(s.lazy(() => storageTierPutStorageTierPolicyResponseSchema)),
      lastUpdatedTime: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
