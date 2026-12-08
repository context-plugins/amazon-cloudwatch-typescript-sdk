import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSinkRequest = {
  /** A name for the sink. */
  name: string;
  /**
   * Assigns one or more tags (key-value pairs) to the link. Tags can help you organize and
   * categorize your resources. You can also use them to scope user permissions by granting a user
   * permission to access or change only resources with certain tag values. For more information
   * about using tags to control access, see Controlling access to Amazon Web Services resources
   * using tags.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSinkRequestSchema: Schema<CreateSinkRequest> = s.object<CreateSinkRequest>(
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
