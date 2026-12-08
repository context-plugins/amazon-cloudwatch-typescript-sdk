import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteResourcePolicyRequest = {
  /** The name of the policy to be revoked. This parameter is required. */
  policyName?: string;
  /** The ARN of the CloudWatch Logs resource for which the resource policy needs to be deleted */
  resourceArn?: string;
  /**
   * The expected revision ID of the resource policy. Required when deleting a resource-scoped
   * policy to prevent concurrent modifications.
   */
  expectedRevisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteResourcePolicyRequestSchema: Schema<DeleteResourcePolicyRequest> =
  s.object<DeleteResourcePolicyRequest>(
    {
      policyName: s.optional(s.string()),
      resourceArn: s.optional(s.string()),
      expectedRevisionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
