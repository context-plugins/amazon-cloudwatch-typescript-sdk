import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListSyslogConfigurationsRequest = {
  /** The name or ARN of the log group to filter syslog configurations for. */
  logGroupIdentifier?: string;
  /** The ID of the VPC endpoint to filter syslog configurations for. */
  vpcEndpointId?: string;
  /**
   * The token for the next set of items to return. You received this token from a previous call.
   */
  nextToken?: string;
  /** The maximum number of syslog configurations to return in the response. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSyslogConfigurationsRequestSchema: Schema<ListSyslogConfigurationsRequest> =
  s.object<ListSyslogConfigurationsRequest>(
    {
      logGroupIdentifier: s.optional(s.string()),
      vpcEndpointId: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
