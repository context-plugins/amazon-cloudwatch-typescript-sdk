import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkConfigurationSchema, type LinkConfiguration } from "./link-configuration.js";

export type CreateLinkOutput = {
  /** The ARN of the link that is newly created. */
  arn?: string;
  /** The random ID string that Amazon Web Services generated as part of the link ARN. */
  id?: string;
  /**
   * The label that you assigned to this link. If the labelTemplate includes variables, this field
   * displays the variables resolved to their actual values.
   */
  label?: string;
  /** The exact label template that you specified, with the variables not resolved. */
  labelTemplate?: string;
  /** The resource types supported by this link. */
  resourceTypes?: string[];
  /** The ARN of the sink that is used for this link. */
  sinkArn?: string;
  /** The tags assigned to the link. */
  tags?: Record<string, string>;
  linkConfiguration?: LinkConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLinkOutputSchema: Schema<CreateLinkOutput> = s.object<CreateLinkOutput>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    label: s.optional(s.string()),
    labelTemplate: s.optional(s.string()),
    resourceTypes: s.optional(s.array(s.string())),
    sinkArn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    linkConfiguration: s.optional(s.lazy(() => linkConfigurationSchema)),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      label: "Label",
      labelTemplate: "LabelTemplate",
      resourceTypes: "ResourceTypes",
      sinkArn: "SinkArn",
      tags: "Tags",
      linkConfiguration: "LinkConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
