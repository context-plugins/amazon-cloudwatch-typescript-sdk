import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateKmsKeyRequest = {
  /**
   * The name of the log group. In your DisassociateKmsKey operation, you must specify either the
   * resourceIdentifier parameter or the logGroup parameter, but you can't specify both.
   */
  logGroupName?: string;
  /**
   * Specifies the target for this operation. You must specify one of the following: Specify the ARN
   * of a log group to stop having CloudWatch Logs use the KMS key to encrypt log events that are
   * ingested and stored by that log group. After you run this operation, CloudWatch Logs encrypts
   * ingested log events with the default CloudWatch Logs method. The log group ARN must be in the
   * following format. Replace REGION and ACCOUNT_ID with your Region and account ID.
   * arn:aws:logs:REGION:ACCOUNT_ID:log-group:LOG_GROUP_NAME Specify the following ARN to stop using
   * this key to encrypt the results of future Star
   */
  resourceIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateKmsKeyRequestSchema: Schema<DisassociateKmsKeyRequest> =
  s.object<DisassociateKmsKeyRequest>(
    {
      logGroupName: s.optional(s.string()),
      resourceIdentifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
