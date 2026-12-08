import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  openSearchResourceStatusSchema,
  type OpenSearchResourceStatus,
} from "./open-search-resource-status.js";

export type OpenSearchWorkspace = {
  /** The ID of this workspace. */
  workspaceId?: string;
  status?: OpenSearchResourceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openSearchWorkspaceSchema: Schema<OpenSearchWorkspace> = s.object<OpenSearchWorkspace>(
  {
    workspaceId: s.optional(s.string()),
    status: s.optional(s.lazy(() => openSearchResourceStatusSchema)),
  },
  { additionalProperties: s.json() },
);
