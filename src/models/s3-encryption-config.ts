import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionModeSchema, type EncryptionMode } from "./encryption-mode.js";

export type S3EncryptionConfig = {
  /**
   * The encryption method to use for artifacts created by this canary. Specify SSE_S3 to use
   * server-side encryption (SSE) with an Amazon S3-managed key. Specify SSE-KMS to use server-side
   * encryption with a customer-managed KMS key. If you omit this parameter, an Amazon Web
   * Services-managed KMS key is used.
   */
  encryptionMode?: EncryptionMode;
  /** The ARN of the customer-managed KMS key to use, if you specify SSE-KMS for EncryptionMode */
  kmsKeyArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3EncryptionConfigSchema: Schema<S3EncryptionConfig> = s.object<S3EncryptionConfig>(
  {
    encryptionMode: s.optional(s.lazy(() => encryptionModeSchema)),
    kmsKeyArn: s.optional(s.string()),
    _keysMap: {
      encryptionMode: "EncryptionMode",
      kmsKeyArn: "KmsKeyArn",
    },
  },
  { additionalProperties: s.json() },
);
