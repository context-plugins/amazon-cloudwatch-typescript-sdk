import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkConfigurationSchema, type LinkConfiguration } from "./link-configuration.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";

export type UpdateLinkRequest = {
  /** The ARN of the link that you want to update. */
  identifier: string;
  /**
   * An array of strings that define which types of data that the source account will send to the
   * monitoring account. Your input here replaces the current set of data types that are shared.
   */
  resourceTypes: ResourceType[];
  linkConfiguration?: LinkConfiguration;
  /**
   * Specifies whether to include the tags associated with the link in the response after the update
   * operation. When IncludeTags is set to true and the caller has the required permission,
   * oam:ListTagsForResource, the API will return the tags for the specified resource. If the caller
   * doesn't have the required permission, oam:ListTagsForResource, the API will raise an exception.
   * The default value is false.
   */
  includeTags?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateLinkRequestSchema: Schema<UpdateLinkRequest> = s.object<UpdateLinkRequest>(
  {
    identifier: s.string(),
    resourceTypes: s.array(s.lazy(() => resourceTypeSchema)),
    linkConfiguration: s.optional(s.lazy(() => linkConfigurationSchema)),
    includeTags: s.optional(s.boolean()),
    _keysMap: {
      identifier: "Identifier",
      resourceTypes: "ResourceTypes",
      linkConfiguration: "LinkConfiguration",
      includeTags: "IncludeTags",
    },
  },
  { additionalProperties: s.json() },
);
