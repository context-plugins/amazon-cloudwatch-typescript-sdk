import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  openSearchResourceStatusSchema,
  type OpenSearchResourceStatus,
} from "./open-search-resource-status.js";

export type OpenSearchApplication = {
  /** The endpoint of the application. */
  applicationEndpoint?: string;
  /** The Amazon Resource Name (ARN) of the application. */
  applicationArn?: string;
  /** The ID of the application. */
  applicationId?: string;
  status?: OpenSearchResourceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openSearchApplicationSchema: Schema<OpenSearchApplication> = s.object<OpenSearchApplication>(
  {
    applicationEndpoint: s.optional(s.string()),
    applicationArn: s.optional(s.string()),
    applicationId: s.optional(s.string()),
    status: s.optional(s.lazy(() => openSearchResourceStatusSchema)),
  },
  { additionalProperties: s.json() },
);
