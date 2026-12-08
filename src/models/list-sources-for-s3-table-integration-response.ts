import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  s3TableIntegrationSourceSchema,
  type S3TableIntegrationSource,
} from "./s3-table-integration-source.js";

export type ListSourcesForS3TableIntegrationResponse = {
  /** The list of data source associations for the specified S3 Table Integration. */
  sources?: S3TableIntegrationSource[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSourcesForS3TableIntegrationResponseSchema: Schema<ListSourcesForS3TableIntegrationResponse> =
  s.object<ListSourcesForS3TableIntegrationResponse>(
    {
      sources: s.optional(s.array(s.lazy(() => s3TableIntegrationSourceSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
