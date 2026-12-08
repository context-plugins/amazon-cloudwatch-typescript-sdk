import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Configuration = {
  /** The Amazon S3 URI where query results are delivered. Must be a valid S3 URI format. */
  destinationIdentifier: string;
  /**
   * The ARN of the IAM role that grants permissions to write query results to the specified Amazon
   * S3 destination.
   */
  roleArn: string;
  /** The Amazon Web Services accountId for the bucket owning account. */
  ownerAccountId?: string;
  /**
   * The Amazon Resource Name (ARN) of the KMS encryption key. Must belong to the same Amazon Web
   * Services Region as the destination Amazon S3 bucket.
   */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ConfigurationSchema: Schema<S3Configuration> = s.object<S3Configuration>(
  {
    destinationIdentifier: s.string(),
    roleArn: s.string(),
    ownerAccountId: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
