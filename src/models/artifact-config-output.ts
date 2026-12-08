import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3EncryptionConfigSchema, type S3EncryptionConfig } from "./s3-encryption-config.js";

export type ArtifactConfigOutput = {
  s3Encryption?: S3EncryptionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const artifactConfigOutputSchema: Schema<ArtifactConfigOutput> = s.object<ArtifactConfigOutput>(
  {
    s3Encryption: s.optional(s.lazy(() => s3EncryptionConfigSchema)),
    _keysMap: {
      s3Encryption: "S3Encryption",
    },
  },
  { additionalProperties: s.json() },
);
