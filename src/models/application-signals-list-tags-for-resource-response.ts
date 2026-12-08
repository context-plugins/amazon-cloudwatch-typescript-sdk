import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ApplicationSignalsListTagsForResourceResponse = {
  /** The list of tag keys and values associated with the resource you specified. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSignalsListTagsForResourceResponseSchema: Schema<ApplicationSignalsListTagsForResourceResponse> =
  s.object<ApplicationSignalsListTagsForResourceResponse>(
    {
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
