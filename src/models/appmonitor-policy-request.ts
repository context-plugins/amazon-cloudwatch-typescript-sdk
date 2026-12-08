import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AppmonitorPolicyRequest = {
  /**
   * The JSON to use as the resource policy. The document can be up to 4 KB in size. For more
   * information about the contents and syntax for this policy, see Using resource-based policies
   * with CloudWatch RUM.
   */
  policyDocument: string;
  /**
   * A string value that you can use to conditionally update your policy. You can provide the
   * revision ID of your existing policy to make mutating requests against that policy. When you
   * assign a policy revision ID, then later requests about that policy will be rejected with an
   * InvalidPolicyRevisionIdException error if they don't provide the correct current revision ID.
   */
  policyRevisionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appmonitorPolicyRequestSchema: Schema<AppmonitorPolicyRequest> =
  s.object<AppmonitorPolicyRequest>(
    {
      policyDocument: s.string(),
      policyRevisionId: s.optional(s.string()),
      _keysMap: {
        policyDocument: "PolicyDocument",
        policyRevisionId: "PolicyRevisionId",
      },
    },
    { additionalProperties: s.json() },
  );
