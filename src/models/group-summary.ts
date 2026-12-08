import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupSummary = {
  /** The unique ID of the group. */
  id?: string;
  /** The name of the group. */
  name?: string;
  /** The ARN of the group. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupSummarySchema: Schema<GroupSummary> = s.object<GroupSummary>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      name: "Name",
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
