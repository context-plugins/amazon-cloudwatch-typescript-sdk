import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  openSearchResourceStatusSchema,
  type OpenSearchResourceStatus,
} from "./open-search-resource-status.js";

export type OpenSearchDataSource = {
  /** The name of the OpenSearch Service data source. */
  dataSourceName?: string;
  status?: OpenSearchResourceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openSearchDataSourceSchema: Schema<OpenSearchDataSource> = s.object<OpenSearchDataSource>(
  {
    dataSourceName: s.optional(s.string()),
    status: s.optional(s.lazy(() => openSearchResourceStatusSchema)),
  },
  { additionalProperties: s.json() },
);
