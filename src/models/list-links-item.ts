import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLinksItem = {
  /** The ARN of the link. */
  arn?: string;
  /** The random ID string that Amazon Web Services generated as part of the link ARN. */
  id?: string;
  /**
   * The label that was assigned to this link at creation, with the variables resolved to their
   * actual values.
   */
  label?: string;
  /** The resource types supported by this link. */
  resourceTypes?: string[];
  /** The ARN of the sink that this link is attached to. */
  sinkArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLinksItemSchema: Schema<ListLinksItem> = s.object<ListLinksItem>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    label: s.optional(s.string()),
    resourceTypes: s.optional(s.array(s.string())),
    sinkArn: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      label: "Label",
      resourceTypes: "ResourceTypes",
      sinkArn: "SinkArn",
    },
  },
  { additionalProperties: s.json() },
);
