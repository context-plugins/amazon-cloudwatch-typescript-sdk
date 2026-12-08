import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupRequest = {
  /**
   * The name for the group. It can include any Unicode characters. The names for all groups in your
   * account, across all Regions, must be unique.
   */
  name: string;
  /**
   * A list of key-value pairs to associate with the group. You can associate as many as 50 tags
   * with a group. Tags can help you organize and categorize your resources. You can also use them
   * to scope user permissions, by granting a user permission to access or change only the resources
   * that have certain tag values.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupRequestSchema: Schema<GroupRequest> = s.object<GroupRequest>(
  {
    name: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
