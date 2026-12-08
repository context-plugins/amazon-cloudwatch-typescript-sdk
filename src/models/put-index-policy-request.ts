import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutIndexPolicyRequest = {
  /**
   * Specify either the log group name or log group ARN to apply this field index policy to. If you
   * specify an ARN, use the format arn:aws:logs:region:account-id:log-group:log_group_name Don't
   * include an * at the end.
   */
  logGroupIdentifier: string;
  /**
   * The index policy document, in JSON format. The following is an example of an index policy
   * document that creates indexes with different types. "policyDocument": "{"Fields": [
   * "TransactionId" ], "FieldsV2": {"RequestId": {"type": "FIELD_INDEX"}, "APIName": {"type":
   * "FACET"}, "StatusCode": {"type": "FACET"}}}" You can use FieldsV2 to specify the type for each
   * field. Supported types are FIELD_INDEX and FACET. Field names within Fields and FieldsV2 must
   * be mutually exclusive. The policy document must include at least one field index. For more
   * information about the fields that can be included and ot
   */
  policyDocument: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putIndexPolicyRequestSchema: Schema<PutIndexPolicyRequest> = s.object<PutIndexPolicyRequest>(
  {
    logGroupIdentifier: s.string(),
    policyDocument: s.string(),
  },
  { additionalProperties: s.json() },
);
