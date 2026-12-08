import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSinkPolicyOutput = {
  /** The ARN of the sink. */
  sinkArn?: string;
  /** The random ID string that Amazon Web Services generated as part of the sink ARN. */
  sinkId?: string;
  /** The policy that you specified, in JSON format. */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSinkPolicyOutputSchema: Schema<GetSinkPolicyOutput> = s.object<GetSinkPolicyOutput>(
  {
    sinkArn: s.optional(s.string()),
    sinkId: s.optional(s.string()),
    policy: s.optional(s.string()),
    _keysMap: {
      sinkArn: "SinkArn",
      sinkId: "SinkId",
      policy: "Policy",
    },
  },
  { additionalProperties: s.json() },
);
