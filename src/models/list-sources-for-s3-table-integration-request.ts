import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListSourcesForS3TableIntegrationRequest = {
  /** The Amazon Resource Name (ARN) of the S3 Table Integration to list associations for. */
  integrationArn: string;
  /** The maximum number of associations to return in a single call. Valid range is 1 to 100. */
  maxResults?: number;
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSourcesForS3TableIntegrationRequestSchema: Schema<ListSourcesForS3TableIntegrationRequest> =
  s.object<ListSourcesForS3TableIntegrationRequest>(
    {
      integrationArn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
