import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutDestinationPolicyRequest = {
  /** A name for an existing destination. */
  destinationName: string;
  /**
   * An IAM policy document that authorizes cross-account users to deliver their log events to the
   * associated destination. This can be up to 5120 bytes.
   */
  accessPolicy: string;
  /**
   * Specify true if you are updating an existing destination policy to grant permission to an
   * organization ID instead of granting permission to individual Amazon Web Services accounts.
   * Before you update a destination policy this way, you must first update the subscription filters
   * in the accounts that send logs to this destination. If you do not, the subscription filters
   * might stop working. By specifying true for forceUpdate, you are affirming that you have already
   * updated the subscription filters. For more information, see Updating an existing cross-account
   * subscription If you omit this parameter,
   */
  forceUpdate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDestinationPolicyRequestSchema: Schema<PutDestinationPolicyRequest> =
  s.object<PutDestinationPolicyRequest>(
    {
      destinationName: s.string(),
      accessPolicy: s.string(),
      forceUpdate: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
