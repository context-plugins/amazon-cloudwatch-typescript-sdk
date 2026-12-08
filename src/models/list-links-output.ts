import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listLinksItemSchema, type ListLinksItem } from "./list-links-item.js";

export type ListLinksOutput = {
  /** An array of structures that contain the information about the returned links. */
  items: ListLinksItem[];
  /** The token to use when requesting the next set of links. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLinksOutputSchema: Schema<ListLinksOutput> = s.object<ListLinksOutput>(
  {
    items: s.array(s.lazy(() => listLinksItemSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
