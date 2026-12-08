import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateLookupTableRequest = {
  /** The ARN of the lookup table to update. */
  lookupTableArn: string;
  /** An updated description of the lookup table. */
  description?: string;
  /**
   * The new CSV content to replace the existing data. The first row must be a header row with
   * column names. The content must use UTF-8 encoding and not exceed 10 MB. You must specify either
   * tableBody or queryId, but not both.
   */
  tableBody?: string;
  /**
   * The ID of a completed or cancelled CloudWatch Logs query whose results replace the lookup table
   * content. A cancelled query replaces the content with the partial results that were available
   * when the query was stopped. You must specify either tableBody or queryId, but not both.
   */
  queryId?: string;
  /**
   * The ARN of the KMS key to use to encrypt the lookup table data. You can use this parameter to
   * add, update, or remove the KMS key. To remove the KMS key and use an Amazon Web Services-owned
   * key instead, specify an empty string.
   */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLookupTableRequestSchema: Schema<UpdateLookupTableRequest> =
  s.object<UpdateLookupTableRequest>(
    {
      lookupTableArn: s.string(),
      description: s.optional(s.string()),
      tableBody: s.optional(s.string()),
      queryId: s.optional(s.string()),
      kmsKeyId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
