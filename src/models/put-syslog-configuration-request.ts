import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutSyslogConfigurationRequest = {
  /** The name or ARN of the log group to associate with the syslog configuration. */
  logGroupIdentifier: string;
  /** The ID of the VPC endpoint to use for syslog ingestion. */
  vpcEndpointId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putSyslogConfigurationRequestSchema: Schema<PutSyslogConfigurationRequest> =
  s.object<PutSyslogConfigurationRequest>(
    {
      logGroupIdentifier: s.string(),
      vpcEndpointId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
