import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSinkPolicyRequest = {
  /** The ARN of the sink to retrieve the policy of. */
  sinkIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSinkPolicyRequestSchema: Schema<GetSinkPolicyRequest> = s.object<GetSinkPolicyRequest>(
  {
    sinkIdentifier: s.string(),
    _keysMap: {
      sinkIdentifier: "SinkIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
