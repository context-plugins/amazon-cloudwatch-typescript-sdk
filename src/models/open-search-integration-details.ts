import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { openSearchApplicationSchema, type OpenSearchApplication } from "./open-search-application.js";
import { openSearchCollectionSchema, type OpenSearchCollection } from "./open-search-collection.js";
import {
  openSearchDataAccessPolicySchema,
  type OpenSearchDataAccessPolicy,
} from "./open-search-data-access-policy.js";
import { openSearchDataSourceSchema, type OpenSearchDataSource } from "./open-search-data-source.js";
import {
  openSearchEncryptionPolicySchema,
  type OpenSearchEncryptionPolicy,
} from "./open-search-encryption-policy.js";
import {
  openSearchLifecyclePolicySchema,
  type OpenSearchLifecyclePolicy,
} from "./open-search-lifecycle-policy.js";
import { openSearchNetworkPolicySchema, type OpenSearchNetworkPolicy } from "./open-search-network-policy.js";
import { openSearchWorkspaceSchema, type OpenSearchWorkspace } from "./open-search-workspace.js";

export type OpenSearchIntegrationDetails = {
  dataSource?: OpenSearchDataSource;
  application?: OpenSearchApplication;
  collection?: OpenSearchCollection;
  workspace?: OpenSearchWorkspace;
  encryptionPolicy?: OpenSearchEncryptionPolicy;
  networkPolicy?: OpenSearchNetworkPolicy;
  accessPolicy?: OpenSearchDataAccessPolicy;
  lifecyclePolicy?: OpenSearchLifecyclePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openSearchIntegrationDetailsSchema: Schema<OpenSearchIntegrationDetails> =
  s.object<OpenSearchIntegrationDetails>(
    {
      dataSource: s.optional(s.lazy(() => openSearchDataSourceSchema)),
      application: s.optional(s.lazy(() => openSearchApplicationSchema)),
      collection: s.optional(s.lazy(() => openSearchCollectionSchema)),
      workspace: s.optional(s.lazy(() => openSearchWorkspaceSchema)),
      encryptionPolicy: s.optional(s.lazy(() => openSearchEncryptionPolicySchema)),
      networkPolicy: s.optional(s.lazy(() => openSearchNetworkPolicySchema)),
      accessPolicy: s.optional(s.lazy(() => openSearchDataAccessPolicySchema)),
      lifecyclePolicy: s.optional(s.lazy(() => openSearchLifecyclePolicySchema)),
    },
    { additionalProperties: s.json() },
  );
