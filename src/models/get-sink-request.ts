import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSinkRequest = {
  /** The ARN of the sink to retrieve information for. */
  identifier: string;
  /**
   * Specifies whether to include the tags associated with the sink in the response. When
   * IncludeTags is set to true and the caller has the required permission, oam:ListTagsForResource,
   * the API will return the tags for the specified resource. If the caller doesn't have the
   * required permission, oam:ListTagsForResource, the API will raise an exception. The default
   * value is false.
   */
  includeTags?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSinkRequestSchema: Schema<GetSinkRequest> = s.object<GetSinkRequest>(
  {
    identifier: s.string(),
    includeTags: s.optional(s.boolean()),
    _keysMap: {
      identifier: "Identifier",
      includeTags: "IncludeTags",
    },
  },
  { additionalProperties: s.json() },
);
