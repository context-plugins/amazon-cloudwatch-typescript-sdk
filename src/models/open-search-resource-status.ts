import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonCloudWatchIntegrationApiSchema,
  type StatusAmazonCloudWatchIntegrationApi,
} from "./status-amazon-cloud-watch-integration-api.js";

export type OpenSearchResourceStatus = {
  /** The current status of this resource. */
  status?: StatusAmazonCloudWatchIntegrationApi;
  /** A message with additional information about the status of this resource. */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openSearchResourceStatusSchema: Schema<OpenSearchResourceStatus> =
  s.object<OpenSearchResourceStatus>(
    {
      status: s.optional(s.lazy(() => statusAmazonCloudWatchIntegrationApiSchema)),
      statusMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
