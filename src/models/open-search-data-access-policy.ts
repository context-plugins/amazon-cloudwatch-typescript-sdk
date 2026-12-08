import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  openSearchResourceStatusSchema,
  type OpenSearchResourceStatus,
} from "./open-search-resource-status.js";

export type OpenSearchDataAccessPolicy = {
  /** The name of the data access policy. */
  policyName?: string;
  status?: OpenSearchResourceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openSearchDataAccessPolicySchema: Schema<OpenSearchDataAccessPolicy> =
  s.object<OpenSearchDataAccessPolicy>(
    {
      policyName: s.optional(s.string()),
      status: s.optional(s.lazy(() => openSearchResourceStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
