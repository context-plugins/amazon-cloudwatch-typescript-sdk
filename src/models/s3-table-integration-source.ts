import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceSchema, type DataSource } from "./data-source.js";
import {
  statusAmazonCloudWatchSourceApiSchema,
  type StatusAmazonCloudWatchSourceApi,
} from "./status-amazon-cloud-watch-source-api.js";

export type S3TableIntegrationSource = {
  /** The unique identifier for this data source association. */
  identifier?: string;
  dataSource?: DataSource;
  /** The current status of the data source association. */
  status?: StatusAmazonCloudWatchSourceApi;
  /** Additional information about the status of the data source association. */
  statusReason?: string;
  /** The timestamp when the data source association was created. */
  createdTimeStamp?: number;
  /** The identifier of the parent data source for this association. */
  parentSourceIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3TableIntegrationSourceSchema: Schema<S3TableIntegrationSource> =
  s.object<S3TableIntegrationSource>(
    {
      identifier: s.optional(s.string()),
      dataSource: s.optional(s.lazy(() => dataSourceSchema)),
      status: s.optional(s.lazy(() => statusAmazonCloudWatchSourceApiSchema)),
      statusReason: s.optional(s.string()),
      createdTimeStamp: s.optional(s.int()),
      parentSourceIdentifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
