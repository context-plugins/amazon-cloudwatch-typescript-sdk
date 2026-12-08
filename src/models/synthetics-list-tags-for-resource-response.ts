import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SyntheticsListTagsForResourceResponse = {
  /** The list of tag keys and values associated with the resource that you specified. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syntheticsListTagsForResourceResponseSchema: Schema<SyntheticsListTagsForResourceResponse> =
  s.object<SyntheticsListTagsForResourceResponse>(
    {
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
