import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAttachedLinksItem = {
  /**
   * The label that was assigned to this link at creation, with the variables resolved to their
   * actual values.
   */
  label?: string;
  /** The ARN of the link. */
  linkArn?: string;
  /** The resource types supported by this link. */
  resourceTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAttachedLinksItemSchema: Schema<ListAttachedLinksItem> = s.object<ListAttachedLinksItem>(
  {
    label: s.optional(s.string()),
    linkArn: s.optional(s.string()),
    resourceTypes: s.optional(s.array(s.string())),
    _keysMap: {
      label: "Label",
      linkArn: "LinkArn",
      resourceTypes: "ResourceTypes",
    },
  },
  { additionalProperties: s.json() },
);
