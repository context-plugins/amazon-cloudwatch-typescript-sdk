import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateKmsKeyRequest = {
  /**
   * The name of the log group. In your AssociateKmsKey operation, you must specify either the
   * resourceIdentifier parameter or the logGroup parameter, but you can't specify both.
   */
  logGroupName?: string;
  /**
   * The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data. This must be a
   * symmetric KMS key. For more information, see Amazon Resource Names and Using Symmetric and
   * Asymmetric Keys.
   */
  kmsKeyId: string;
  /**
   * Specifies the target for this operation. You must specify one of the following: Specify the
   * following ARN to have future GetQueryResults operations in this account encrypt the results
   * with the specified KMS key. Replace REGION and ACCOUNT_ID with your Region and account ID.
   * arn:aws:logs:REGION:ACCOUNT_ID:query-result:* Specify the ARN of a log group to have CloudWatch
   * Logs use the KMS key to encrypt log events that are ingested and stored by that log group. The
   * log group ARN must be in the following format. Replace REGION and ACCOUNT_ID with your Region
   * and account ID. arn:aws:logs:REGION:ACCO
   */
  resourceIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateKmsKeyRequestSchema: Schema<AssociateKmsKeyRequest> = s.object<AssociateKmsKeyRequest>(
  {
    logGroupName: s.optional(s.string()),
    kmsKeyId: s.string(),
    resourceIdentifier: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
