import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listSinksItemSchema, type ListSinksItem } from "./list-sinks-item.js";

export type ListSinksOutput = {
  /** An array of structures that contain the information about the returned sinks. */
  items: ListSinksItem[];
  /** The token to use when requesting the next set of sinks. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSinksOutputSchema: Schema<ListSinksOutput> = s.object<ListSinksOutput>(
  {
    items: s.array(s.lazy(() => listSinksItemSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      items: "Items",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
