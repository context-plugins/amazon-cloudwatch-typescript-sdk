import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LookupTableConfiguration = {
  /**
   * The name of the lookup table to create or update with query results. The name can contain only
   * alphanumeric characters and underscores.
   */
  tableName: string;
  /**
   * The ARN of the IAM role that grants permissions to create or update the lookup table with query
   * results.
   */
  roleArn: string;
  /** A description of the lookup table. */
  description?: string;
  /**
   * The ARN of the KMS key to use to encrypt the lookup table data. If you don't specify a key, the
   * data is encrypted with an Amazon Web Services-owned key.
   */
  kmsKeyId?: string;
  /**
   * Key-value pairs to associate with the lookup table for resource management and cost allocation.
   * The service applies tags only during initial table creation.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lookupTableConfigurationSchema: Schema<LookupTableConfiguration> =
  s.object<LookupTableConfiguration>(
    {
      tableName: s.string(),
      roleArn: s.string(),
      description: s.optional(s.string()),
      kmsKeyId: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
