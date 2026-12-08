import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutResourcePolicyRequest = {
  /** Name of the new policy. This parameter is required. */
  policyName?: string;
  /**
   * Details of the new policy, including the identity of the principal that is enabled to put logs
   * to this account. This is formatted as a JSON string. This parameter is required. The following
   * example creates a resource policy enabling the Route 53 service to put DNS query logs in to the
   * specified log group. Replace "logArn" with the ARN of your CloudWatch Logs resource, such as a
   * log group or log stream. CloudWatch Logs also supports aws:SourceArn and aws:SourceAccount
   * condition context keys. In the example resource policy, you would replace the value of
   * SourceArn with the resource making the ca
   */
  policyDocument?: string;
  /**
   * The ARN of the CloudWatch Logs resource to which the resource policy needs to be added or
   * attached. Currently only supports LogGroup ARN.
   */
  resourceArn?: string;
  /**
   * The expected revision ID of the resource policy. Required when resourceArn is provided to
   * prevent concurrent modifications. Use null when creating a resource policy for the first time.
   */
  expectedRevisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putResourcePolicyRequestSchema: Schema<PutResourcePolicyRequest> =
  s.object<PutResourcePolicyRequest>(
    {
      policyName: s.optional(s.string()),
      policyDocument: s.optional(s.string()),
      resourceArn: s.optional(s.string()),
      expectedRevisionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
