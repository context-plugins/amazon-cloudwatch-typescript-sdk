import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceTypeSchema, type SourceType } from "./source-type.js";

export type SyslogConfiguration = {
  /** The ARN of the log group associated with this syslog configuration. */
  logGroupArn?: string;
  /** The source type for the syslog configuration. */
  sourceType?: SourceType;
  /** The ID of the VPC endpoint used for syslog ingestion. */
  vpcEndpointId?: string;
  /**
   * The time when the syslog configuration was created, expressed as the number of milliseconds
   * after Jan 1, 1970 00:00:00 UTC.
   */
  createdAt?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syslogConfigurationSchema: Schema<SyslogConfiguration> = s.object<SyslogConfiguration>(
  {
    logGroupArn: s.optional(s.string()),
    sourceType: s.optional(s.lazy(() => sourceTypeSchema)),
    vpcEndpointId: s.optional(s.string()),
    createdAt: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
