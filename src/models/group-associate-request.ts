import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupAssociateRequest = {
  /** The ARN of the canary that you want to associate with the specified group. */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupAssociateRequestSchema: Schema<GroupAssociateRequest> = s.object<GroupAssociateRequest>(
  {
    resourceArn: s.string(),
    _keysMap: {
      resourceArn: "ResourceArn",
    },
  },
  { additionalProperties: s.json() },
);
