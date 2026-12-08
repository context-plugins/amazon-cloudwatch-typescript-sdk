import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listAttachedLinksItemSchema, type ListAttachedLinksItem } from "./list-attached-links-item.js";

export type ListAttachedLinksOutput = {
  /** An array of structures that contain the information about the attached links. */
  items: ListAttachedLinksItem[];
  /** The token to use when requesting the next set of links. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAttachedLinksOutputSchema: Schema<ListAttachedLinksOutput> =
  s.object<ListAttachedLinksOutput>(
    {
      items: s.array(s.lazy(() => listAttachedLinksItemSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
