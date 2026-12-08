import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLookupTableRequest = {
  /**
   * The name of the lookup table. The name must be unique within your account and Region. The name
   * can contain only alphanumeric characters and underscores, and can be up to 256 characters long.
   */
  lookupTableName: string;
  /** A description of the lookup table. The description can be up to 1024 characters long. */
  description?: string;
  /**
   * The CSV content of the lookup table. The first row must be a header row with column names. The
   * content must use UTF-8 encoding and not exceed 10 MB. You must specify either tableBody or
   * queryId, but not both.
   */
  tableBody?: string;
  /**
   * The ID of a completed or cancelled CloudWatch Logs query whose results populate the lookup
   * table. A cancelled query populates the table with the partial results that were available when
   * the query was stopped. You must specify either tableBody or queryId, but not both.
   */
  queryId?: string;
  /**
   * The ARN of the KMS key to use to encrypt the lookup table data. If you don't specify a key, the
   * data is encrypted with an Amazon Web Services-owned key.
   */
  kmsKeyId?: string;
  /**
   * A list of key-value pairs to associate with the lookup table. You can associate as many as 50
   * tags with a lookup table. Tags can help you organize and categorize your resources.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLookupTableRequestSchema: Schema<CreateLookupTableRequest> =
  s.object<CreateLookupTableRequest>(
    {
      lookupTableName: s.string(),
      description: s.optional(s.string()),
      tableBody: s.optional(s.string()),
      queryId: s.optional(s.string()),
      kmsKeyId: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
