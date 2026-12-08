import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ListTagsForResourceOutput = {
  /** The list of tag keys and values associated with the resource you specified. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceOutputSchema: Schema<ListTagsForResourceOutput> =
  s.object<ListTagsForResourceOutput>(
    {
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
