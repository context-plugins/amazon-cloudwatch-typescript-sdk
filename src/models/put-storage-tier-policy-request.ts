import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  storageTierPutStorageTierPolicyRequestSchema,
  type StorageTierPutStorageTierPolicyRequest,
} from "./storage-tier-put-storage-tier-policy-request.js";

export type PutStorageTierPolicyRequest = {
  /**
   * The storage tier to set for the account. Use INTELLIGENT_TIERING to automatically optimize
   * storage costs by moving log data to the appropriate tier based on access frequency.
   */
  storageTier: StorageTierPutStorageTierPolicyRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putStorageTierPolicyRequestSchema: Schema<PutStorageTierPolicyRequest> =
  s.object<PutStorageTierPolicyRequest>(
    {
      storageTier: storageTierPutStorageTierPolicyRequestSchema,
    },
    { additionalProperties: s.json() },
  );
