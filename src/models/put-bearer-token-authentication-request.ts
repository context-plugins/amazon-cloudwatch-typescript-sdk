import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutBearerTokenAuthenticationRequest = {
  /**
   * The name or ARN of the log group. Type: String Length Constraints: Minimum length of 1. Maximum
   * length of 512. Pattern: [\.\-_/#A-Za-z0-9]+ Required: Yes
   */
  logGroupIdentifier: string;
  /** Whether to enable bearer token authentication. Type: Boolean Required: Yes */
  bearerTokenAuthenticationEnabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putBearerTokenAuthenticationRequestSchema: Schema<PutBearerTokenAuthenticationRequest> =
  s.object<PutBearerTokenAuthenticationRequest>(
    {
      logGroupIdentifier: s.string(),
      bearerTokenAuthenticationEnabled: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
