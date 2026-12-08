import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  openSearchResourceStatusSchema,
  type OpenSearchResourceStatus,
} from "./open-search-resource-status.js";

export type OpenSearchCollection = {
  /** The endpoint of the collection. */
  collectionEndpoint?: string;
  /** The ARN of the collection. */
  collectionArn?: string;
  status?: OpenSearchResourceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openSearchCollectionSchema: Schema<OpenSearchCollection> = s.object<OpenSearchCollection>(
  {
    collectionEndpoint: s.optional(s.string()),
    collectionArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => openSearchResourceStatusSchema)),
  },
  { additionalProperties: s.json() },
);
