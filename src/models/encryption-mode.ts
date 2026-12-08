import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The encryption method to use for artifacts created by this canary. Specify SSE_S3 to use
 * server-side encryption (SSE) with an Amazon S3-managed key. Specify SSE-KMS to use server-side
 * encryption with a customer-managed KMS key. If you omit this parameter, an Amazon Web
 * Services-managed KMS key is used.
 */
export const EncryptionMode = {
  SseS3: "SSE_S3",
  SseKms: "SSE_KMS",
} as const;
export type EncryptionMode = (typeof EncryptionMode)[keyof typeof EncryptionMode] | (string & {});

export const encryptionModeSchema: EnumSchema<EncryptionMode> = s.enumOf<EncryptionMode>(EncryptionMode);
