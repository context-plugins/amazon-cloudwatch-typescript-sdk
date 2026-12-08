import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSyslogConfigurationRequest = {
  /** The name or ARN of the log group to remove the syslog configuration from. */
  logGroupIdentifier: string;
  /** The ID of the VPC endpoint associated with the syslog configuration to delete. */
  vpcEndpointId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSyslogConfigurationRequestSchema: Schema<DeleteSyslogConfigurationRequest> =
  s.object<DeleteSyslogConfigurationRequest>(
    {
      logGroupIdentifier: s.string(),
      vpcEndpointId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
