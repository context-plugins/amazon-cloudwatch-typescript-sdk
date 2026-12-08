import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkConfigurationSchema, type LinkConfiguration } from "./link-configuration.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";

export type CreateLinkRequest = {
  /**
   * Specify a friendly human-readable name to use to identify this source account when you are
   * viewing data from it in the monitoring account. You can use a custom label or use the following
   * variables: $AccountName is the name of the account $AccountEmail is the globally unique email
   * address of the account $AccountEmailNoDomain is the email address of the account without the
   * domain name In the Amazon Web Services GovCloud (US-East) and Amazon Web Services GovCloud
   * (US-West) Regions, the only supported option is to use custom labels, and the $AccountName,
   * $AccountEmail, and $AccountEmailNoDomain va
   */
  labelTemplate: string;
  /**
   * An array of strings that define which types of data that the source account shares with the
   * monitoring account.
   */
  resourceTypes: ResourceType[];
  /**
   * The ARN of the sink to use to create this link. You can use ListSinks to find the ARNs of
   * sinks. For more information about sinks, see CreateSink.
   */
  sinkIdentifier: string;
  /**
   * Assigns one or more tags (key-value pairs) to the link. Tags can help you organize and
   * categorize your resources. You can also use them to scope user permissions by granting a user
   * permission to access or change only resources with certain tag values. For more information
   * about using tags to control access, see Controlling access to Amazon Web Services resources
   * using tags.
   */
  tags?: Record<string, string>;
  linkConfiguration?: LinkConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLinkRequestSchema: Schema<CreateLinkRequest> = s.object<CreateLinkRequest>(
  {
    labelTemplate: s.string(),
    resourceTypes: s.array(s.lazy(() => resourceTypeSchema)),
    sinkIdentifier: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    linkConfiguration: s.optional(s.lazy(() => linkConfigurationSchema)),
    _keysMap: {
      labelTemplate: "LabelTemplate",
      resourceTypes: "ResourceTypes",
      sinkIdentifier: "SinkIdentifier",
      tags: "Tags",
      linkConfiguration: "LinkConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
